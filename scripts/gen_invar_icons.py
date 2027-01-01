"""Compile original, 16-unit construction drawings into one independent record per drawing.

A closed rail records the outside, never the centreline. Open rails denote axes.
The printable npm and packed Pion records use the same 1/256 units on the 24-unit grid.
No input artwork, geometry library or network access is required.
"""
from functools import cache
from math import dist, pi
from pathlib import Path
import json
import re
import icon_catalog
import icon_codec
from gen_desktop_icons import read_map
from icon_corners import corners
from icon_draw import FIT, held_end, interior_run
from icon_geom import clockwise_shell, line
from icon_place import held, placed, standing
import icon_tones
from icon_quality import brought, carries, carved, lines_alone, loose, owned, segment

from icon_shards import (
    shard_a_nav_edit,
    shard_b_agent_state_comm,
    shard_c_files_ui_media_type,
    shard_d_dev_workspace,
    shard_e_world,
    shard_f_things,
    shard_g_tools,
    shard_h_life,
    shard_i_signs,
    shard_j_goods,
    shard_k_wild,
    shard_l_joined,
    shard_m_named,
    shard_n_files_stores,
    shard_o_dates_talk,
    shard_p_people_body,
    shard_q_struck_marked,
    shard_r_arrows_shapes,
    shard_s_signs_letters,
    shard_t_craft_layout,
    shard_u_media_devices,
    shard_v_code,
    shard_w_goods,
    shard_x_home_house,
    shard_y_outdoors,
    shard_z_traffic,
    shard_za_phones_screens,
    shard_zb_sound_power,
    shard_zc_text_math,
    shard_zd_folders_editing,
    shard_ze_people_hands,
    shard_zf_sky_garden,
    shard_zg_road_sport,
    shard_zh_devices_care,
    shard_zi_house_tools,
    shard_zj_sparkles,
    shard_zk_minds_code,
    shard_zl_charts_data,
    shard_zm_dates_clocks,
    shard_zn_arrows,
    shard_zo_files_folders,
    shard_zp_books_lists,
    shard_zq_money,
    shard_zr_shopping_parcels,
    shard_zs_phones_servers,
    shard_zt_maps,
    shard_zu_shapes_signs,
    shard_zv_animals,
    shard_zw_games_signs,
    shard_zx_farm_fruit_keys,
    shard_zy_shields_locks,
    shard_zz_unlocked_private,
    shard_zza_stationery,
    shard_zzb_hand_tools,
    shard_zzc_kitchen,
    shard_zzd_marks_selection,
    shard_zze_adjustments,
    shard_zzf_games,
    shard_zzg_sports,
    shard_zzh_work_vehicles,
    shard_zzi_travel,
    shard_zzj_buildings,
    shard_zzk_space,
    shard_zzl_plants_garden,
    shard_zzm_land_animals,
    shard_zzn_small_animals,
    shard_zzo_fruit_savoury,
    shard_zzp_sweets_drinks,
    shard_zzq_cooking,
    shard_zzr_furniture,
    shard_zzs_laundry_pets,
    shard_zzt_clothes_care,
    shard_zzu_desk_art,
    shard_zzv_music,
    shard_zzw_photo_film,
    shard_zzx_feasts,
    shard_zzy_medicine,
    shard_zzz_science,
    shard_zzza_faces_hands,
    shard_zzzb_bells_talk,
    shard_zzzc_people_homes,
    shard_zzzd_badges_parcels,
    shard_zzze_borders_tables,
    shard_zzzf_curves_maths,
    shard_zzzg_marked_bodies,
    shard_zzzh_coins_clouds,
    shard_zzzi_sparkles_arrows,
    shard_zzzj_knots_letters,
    shard_zzzk_focus_pads,
    shard_zzzl_animals_food,
    shard_zzzm_buildings_toys,
    shard_zzzn_arrows_comm_commerce,
    shard_zzzn_devices_cars_home,
    shard_zzzn_more_signs,
    shard_zzzo_money_ui,
    shard_zzzo_objects_travel,
    shard_zzzo_auto_home,
    shard_zzzo_shapes_ui,
    shard_zzzp_marks_states,
    shard_zzzp_signs_maths,
    shard_zzzp_objects_world,
    shard_zzzq_currencies_signs,
    shard_zzzq_media_ui,
    shard_zzzq_weather_traffic,
    shard_zzzq_world_home,
    shard_zzzs_layout,
    shard_zzzs_craft,
    shard_zzzt_canvas_media,
    shard_zzzu_design_media,
    shard_zzzu_text_ideas,
    shard_zzzv_toys_objects,
    shard_zzzv_talk_media,
    shard_zzzw_systems,
    shard_zzzx_app_places,
    shard_zzzy_a_letters,
    shard_zzzy_a_scripts,
    shard_zzzy_a_arrows,
    shard_zzzy_a_shapes,
    shard_zzzy_b1_chat,
    shard_zzzy_b1_home_doc,
    shard_zzzy_b1_mail_phone,
    shard_zzzy_b1_net_world,
    shard_zzzy_b1_search,
    shard_zzzy_b2_windows,
    shard_zzzy_b2_calendars,
    shard_zzzy_b2_clocks,
    shard_zzzy_b2_timers,
    shard_zzzy_c_cars,
    shard_zzzy_c_vehicles,
    shard_zzzy_c_travel_routes,
    shard_zzzy_c_packages,
    shard_zzzy_d1_money,
    shard_zzzy_d1_charts_shop,
    shard_zzzy_d1_security,
    shard_zzzy_d2_infra,
    shard_zzzy_d2_devices,
    shard_zzzy_e_games,
    shard_zzzy_e_rewards,
    shard_zzzy_e_festivals,
    shard_zzzy_e_hands,
    shard_zzzy_f_food,
    shard_zzzy_f_clothes,
    shard_zzzy_f_care,
    shard_zzzy_f_home,
    shard_zzzy_f_medical,
    shard_zzzy_g_space,
    shard_zzzy_g_weather,
    shard_zzzy_g_faces,
    shard_zzzy_g_pets,
    shard_zzzy_h_minds,
    shard_zzzy_h_media,
    shard_zzzy_h_people,
    shard_zzzy_h_marks,
    shard_zzzz_logos,
)

SHARDS = (
    shard_a_nav_edit,
    shard_b_agent_state_comm,
    shard_c_files_ui_media_type,
    shard_d_dev_workspace,
    shard_e_world,
    shard_f_things,
    shard_g_tools,
    shard_h_life,
    shard_i_signs,
    shard_j_goods,
    shard_k_wild,
    shard_l_joined,
    shard_m_named,
    shard_n_files_stores,
    shard_o_dates_talk,
    shard_p_people_body,
    shard_q_struck_marked,
    shard_r_arrows_shapes,
    shard_s_signs_letters,
    shard_t_craft_layout,
    shard_u_media_devices,
    shard_v_code,
    shard_w_goods,
    shard_x_home_house,
    shard_y_outdoors,
    shard_z_traffic,
    shard_za_phones_screens,
    shard_zb_sound_power,
    shard_zc_text_math,
    shard_zd_folders_editing,
    shard_ze_people_hands,
    shard_zf_sky_garden,
    shard_zg_road_sport,
    shard_zh_devices_care,
    shard_zi_house_tools,
    shard_zj_sparkles,
    shard_zk_minds_code,
    shard_zl_charts_data,
    shard_zm_dates_clocks,
    shard_zn_arrows,
    shard_zo_files_folders,
    shard_zp_books_lists,
    shard_zq_money,
    shard_zr_shopping_parcels,
    shard_zs_phones_servers,
    shard_zt_maps,
    shard_zu_shapes_signs,
    shard_zv_animals,
    shard_zw_games_signs,
    shard_zx_farm_fruit_keys,
    shard_zy_shields_locks,
    shard_zz_unlocked_private,
    shard_zza_stationery,
    shard_zzb_hand_tools,
    shard_zzc_kitchen,
    shard_zzd_marks_selection,
    shard_zze_adjustments,
    shard_zzf_games,
    shard_zzg_sports,
    shard_zzh_work_vehicles,
    shard_zzi_travel,
    shard_zzj_buildings,
    shard_zzk_space,
    shard_zzl_plants_garden,
    shard_zzm_land_animals,
    shard_zzn_small_animals,
    shard_zzo_fruit_savoury,
    shard_zzp_sweets_drinks,
    shard_zzq_cooking,
    shard_zzr_furniture,
    shard_zzs_laundry_pets,
    shard_zzt_clothes_care,
    shard_zzu_desk_art,
    shard_zzv_music,
    shard_zzw_photo_film,
    shard_zzx_feasts,
    shard_zzy_medicine,
    shard_zzz_science,
    shard_zzza_faces_hands,
    shard_zzzb_bells_talk,
    shard_zzzc_people_homes,
    shard_zzzd_badges_parcels,
    shard_zzze_borders_tables,
    shard_zzzf_curves_maths,
    shard_zzzg_marked_bodies,
    shard_zzzh_coins_clouds,
    shard_zzzi_sparkles_arrows,
    shard_zzzj_knots_letters,
    shard_zzzk_focus_pads,
    shard_zzzl_animals_food,
    shard_zzzm_buildings_toys,
    shard_zzzn_arrows_comm_commerce,
    shard_zzzn_devices_cars_home,
    shard_zzzn_more_signs,
    shard_zzzo_money_ui,
    shard_zzzo_objects_travel,
    shard_zzzo_auto_home,
    shard_zzzo_shapes_ui,
    shard_zzzp_marks_states,
    shard_zzzp_signs_maths,
    shard_zzzp_objects_world,
    shard_zzzq_currencies_signs,
    shard_zzzq_media_ui,
    shard_zzzq_weather_traffic,
    shard_zzzq_world_home,
    shard_zzzs_layout,
    shard_zzzs_craft,
    shard_zzzt_canvas_media,
    shard_zzzu_design_media,
    shard_zzzu_text_ideas,
    shard_zzzv_toys_objects,
    shard_zzzv_talk_media,
    shard_zzzw_systems,
    shard_zzzx_app_places,
    shard_zzzy_a_letters,
    shard_zzzy_a_scripts,
    shard_zzzy_a_arrows,
    shard_zzzy_a_shapes,
    shard_zzzy_b1_chat,
    shard_zzzy_b1_home_doc,
    shard_zzzy_b1_mail_phone,
    shard_zzzy_b1_net_world,
    shard_zzzy_b1_search,
    shard_zzzy_b2_windows,
    shard_zzzy_b2_calendars,
    shard_zzzy_b2_clocks,
    shard_zzzy_b2_timers,
    shard_zzzy_c_cars,
    shard_zzzy_c_vehicles,
    shard_zzzy_c_travel_routes,
    shard_zzzy_c_packages,
    shard_zzzy_d1_money,
    shard_zzzy_d1_charts_shop,
    shard_zzzy_d1_security,
    shard_zzzy_d2_infra,
    shard_zzzy_d2_devices,
    shard_zzzy_e_games,
    shard_zzzy_e_rewards,
    shard_zzzy_e_festivals,
    shard_zzzy_e_hands,
    shard_zzzy_f_food,
    shard_zzzy_f_clothes,
    shard_zzzy_f_care,
    shard_zzzy_f_home,
    shard_zzzy_f_medical,
    shard_zzzy_g_space,
    shard_zzzy_g_weather,
    shard_zzzy_g_faces,
    shard_zzzy_g_pets,
    shard_zzzy_h_minds,
    shard_zzzy_h_media,
    shard_zzzy_h_people,
    shard_zzzy_h_marks,
    shard_zzzz_logos,
)

# Objects stand where the eye finds their middle; the generator seats them. The signs
# of a toolbar, a menu or a text keep the box or the line their neighbours have. A
# drawing says `seated=` when it is the other kind than the rest of its file.
SIGNS = {
    shard_a_nav_edit,
    shard_b_agent_state_comm,
    shard_c_files_ui_media_type,
    shard_d_dev_workspace,
    shard_n_files_stores,
    shard_o_dates_talk,
    shard_q_struck_marked,
    shard_r_arrows_shapes,
    shard_s_signs_letters,
    shard_t_craft_layout,
    shard_u_media_devices,
    shard_v_code,
    shard_zzzi_sparkles_arrows,
    shard_zzzj_knots_letters,
    shard_zzzk_focus_pads,
    shard_zzzp_signs_maths,
    shard_zzzq_currencies_signs,
    shard_zzzs_layout,
    shard_zzzs_craft,
    shard_zzzy_a_letters,
    shard_zzzy_a_scripts,
    shard_zzzy_a_arrows,
}

ROOT = Path(__file__).resolve().parents[1]
# Thirteen construction frames. The short edge determines the corner family.
FRAMES = dict(square=(14,14), disc=(14,14), tray=(14,12), strip=(14,10),
              upright=(12,14), narrow=(10,14), triangle=(13,12.4), letter=(11,12),
              arrow=(10,7.5), tick=(10,8), cross=(10,10),
              chevron=(5.5,10), diagonal=(7.5,7.5))
CATALOG, GROUPS = icon_catalog.read(icon_catalog.LIST.read_text())
# The records stand in the order of the list, whatever file a drawing is kept in.
MASTER_ORDER = tuple(i.name for i in CATALOG)
PAIRS = {i.name for i in CATALOG if i.solid}
GROUP = {i.name: i.group for i in CATALOG}
SOFT = {'Nature', 'Faces'}


def living(name):
    """What lives has no corners, only points that are tighter than a pen: beasts, faces and hands."""
    return GROUP[name] in SOFT or name.split('-')[0] in ('hand', 'thumbs') and GROUP[name] in ('Communication', 'Commerce', 'Editing')


# The low digit selects geometry. The next selects the paint operation.
PRIMITIVES = ("Poly", "Cubic", "Arc", "Circle", "Cut")
ROLES = ("shell", "rail", "symbol", "spot", "rim", "axis", "strike", "break", "ring", "inset-mark", "inset-dot", "open-outline-closed-fill")
FAR = 16   # no point lies so far from the middle: the line stays where it is drawn
KINDS = dict(B=("Poly","shell"), L=("Poly","axis"), A=("Poly","rim"),
             G=("Poly","symbol"), S=("Poly","rail"), C=("Circle","shell"),
             D=("Circle","spot"), H=("Circle","shell"), K=("Circle","spot"),
             P=("Cubic","spot"), V=("Cubic","shell"), U=("Cubic","rail"), T=("Cubic","axis"), Q=("Cubic","symbol"), E=("Arc","rail"), Y=("Arc","rail"),
             M=("Arc","shell"), X=("Cut","strike"), Z=("Cut","axis"), J=("Cut","break"),
             # Open cubic centreline. Only the filled silhouette spans its ends.
             F=("Cubic","open-outline-closed-fill"),
             I=("Poly","inset-mark"), O=("Circle","inset-dot"),
             # The rest of the way round a body, from the end of the line before it to its start (`icon_tones.bed`).
             N=("Poly","rail"))


class Side(float):
    """A construction side whose upper corners take a part of the radius.

    `.5` is a tapered object with tight shoulders. `0` welds the top of a body
    straight into the lid above it. In a shard it is written `(side, crown)`.
    On a cut `0` says that it is a mark: a cut that ends near an edge is a seam
    else, and runs out over it.
    """
    def __new__(cls, side, crown):
        assert crown in (0, .5), crown
        value = super().__new__(cls, side)
        value.crown = crown
        return value

    def __getnewargs__(self):
        return float(self), self.crown


def fitted(family):
    return family in FIT


def masters():
    """A fresh record for every drawing."""
    return {name: master(name) for name in _asked()}


def master(name):
    """A fresh record of one drawing. It is worked out when it is asked for, once, and the others are not."""
    return dict(_drawn(name))


def drawing(name, family, *parts, pivots=(), dx=0, hidden=(), solid=(), seated=True, dark=False, soft=False, body=None, turned=(), given=False):
    """What a call of `add` in a shard comes to: the lines end in the walls they meet, and an object is on its seat.
    What is `dark` is a plate in the outline too, and what is cut out of it is cut out of both.
    What is `soft`, as a bow or a string, has no corners that the setting could make hard, or its parts that are named so
    have none (`icon_corners`).
    `body` is what lies in the paler ink when it is toned, where its lines and its solid do not say it (`icon_tones`): shells
    and plates, or an empty row for a drawing that goes round nothing. `turned` has a point in every white of which its solid
    says the wrong thing. What is `given` is a mark that belongs to someone (`shard_zzzz_logos`): no setting changes a corner of it,
    and the rules for what the set draws itself are not asked of it."""
    if not parts or family not in FRAMES:
        raise ValueError(name)
    # `solid` replaces the parts when the icon is filled. A closed Q in it
    # is a hole of its own shape.
    parts,solid = ([(k,p,Side(*side) if isinstance(side,tuple) else side,pts) for k,p,side,pts in rows]
                   for rows in (parts,solid))
    assert all(k=="B" or k in "GQ" and not side.crown for k,_,side,_ in parts+solid if isinstance(side,Side)), name
    filled = carved(solid or parts)
    if filled != (solid or parts):
        solid = filled
    parts,solid = standing(held(parts, hidden)),standing(solid)
    # One hinge holds every part, so an object turns as one piece.
    if len(pivots) == 1:
        pivots = list(pivots)*(1+max(p for _,p,*_ in parts))
    # A mark that only the solid has, as what is on the face of a cup, is numbered after all that both have.
    known = {p for _,p,*_ in parts}
    assert all(p in known or p > max(known) for _,p,*_ in solid), name
    # A sign of lines alone is fitted to the size of its frame; an object keeps the size it is drawn at.
    assert not (seated and fitted(family) and all(k in "LSEUT" for k,*_ in parts+solid)), f"{name}: draw it in a square frame"
    assert not dark or not solid and all(k in "PGQ" for k,*_ in parts), name
    g = dict(family=family, parts=parts, pivots=pivots, dx=dx, hidden=hidden, solid=solid, dark=dark, soft=soft, body=body if body is None else list(body), turned=list(turned), given=given)
    g['solid'] = owned(g)
    return placed(g) if seated else g


@cache
def _drawn(name):
    family,parts,more = _asked()[name]
    return drawing(name, family, *parts, **more)


@cache
def _asked():
    """What the shards say of every drawing."""
    art = {}

    def add(name, family, *parts, **more):
        if name in art:
            raise ValueError(name)
        art[name] = family,parts,{'seated': shard not in SIGNS, **more}

    for shard in SHARDS:
        shard.draw(add)
    listed = set(MASTER_ORDER)
    if art.keys() != listed:
        raise ValueError('; '.join(f"{', '.join(sorted(n))}: {why}" for n,why in (
            (art.keys()-listed, 'drawn, but not in scripts/invar_icons.txt'),
            (listed-art.keys(), 'in scripts/invar_icons.txt, but no shard draws it')) if n))
    return {name: art[name] for name in MASTER_ORDER}


def names():
    return icon_catalog.names(CATALOG)


def one(v):
    assert 0<=v<89,v
    return chr(35+v)

def word(v):
    assert 0<=v<89**2,v
    return one(v//89)+one(v%89)

def coord(x):
    return word(round(x*384))

def straights(primitive, pts):
    """Which pieces of a drawn curve are straight lines. Of those only the end is written down, for as many as one sign counts;
    any after them are written as the curves they are."""
    line = [all(segment(p,a,d) < .002 for p in (b,c)) for a,b,c,d in (pts[i:i+4] for i in range(0,len(pts)-1,3))] if primitive == 'Cubic' else []
    return [is_line and sum(line[:i]) < 88 for i,is_line in enumerate(line)]

def written(kind, pts):
    """How many points of a run the record holds."""
    return len(pts)-2*sum(straights(KINDS[kind][0],pts))

def dotted_frame(parts):
    """Disjoint clockwise frames followed by dots and straight dividers."""
    frames = []
    for op, _, _, box in parts:
        if op != "B":
            break
        if len(box) != 4:
            return False
        (x,y),_,(u,v),_ = box
        if box != [(x,y),(u,y),(u,v),(x,v)] or min(u-x,v-y) <= 4:
            return False
        if any(x <= c and a <= u and y <= d and b <= v for a,b,c,d in frames):
            return False
        frames.append((x,y,u,v))
    marks = parts[len(frames):]
    return (bool(frames) and any(k=="K" for k,*_ in marks)
            and all(k in "KG" and len(pts)==2 for k,_,_,pts in marks))


def record(name, g, tones, bed=(), off=None):
    """One drawing as it is written down. No drawing asks about another, but for `off`: what is struck through in one of the two
    is drawn alike in both, so the line can travel between them."""
    count=1+max(p[1] for p in g['parts']+g['solid'])
    family=g['family']
    # Winding cuts must stay on the same even-odd shape as the shell.
    # A mark that stands beside the plates and not on one is a part like any other.
    grouped=carries(g)
    clipped=any(k=="J" for k,_,_,_ in g['parts'])
    axes=brought(g)
    # Keep dots as true disks on both sides of a travelling cut.
    struck=any(k in 'XZ' for drawing in (g,off or g) for k,_,_,_ in drawing['parts'])
    grouped=grouped and (g['dark'] or any(k in 'BCMVHF' for k,_,_,_ in g['parts']) or any(k in 'BCMVHFP' for k,_,_,_ in g['solid']))
    batch=not struck and dotted_frame(g['parts'])
    flags=int(family=='square')+2*grouped+4*clipped+8*axes+16*struck+32*batch+64*g['dark']
    under=g['body'] or [('P',part,0,[way[0],*(q for a,b in zip(way,way[1:]+way[:1]) for q in line(a,b)[1:])]) for part,at,way in bed if at is None]
    led={at: ('N',part,0,way) for part,at,way in bed if at is not None}
    blob=one(count)+one(len(g['parts'])+len(g['solid'])+len(under)+len(led))+one(flags)+coord(g['dx'])
    span=FIT.get(family,14)
    blob+=coord(span/2)+one(sum(1<<part for part in loose(g) if part < 6))
    pivots=g['pivots'] or [(8,8)]*count
    assert len(pivots)==count,f"{name}: {len(pivots)} pivots for {count} parts"
    for x,y in pivots:
        blob+=coord(x+2)+coord(y+2)    # it may lie outside: what the wind brings comes from there
    # (the bed first, so that what is cut out of the drawing is cut out of it)
    rows=[(look,when,run) for look,when in ((under,2),(g['parts'],bool(g['solid'])),(g['solid'],2)) for run in look]
    looks=[[(k,part,side,clockwise_shell(pts) if k in 'VP' else pts) for k,part,side,pts in look] for look in (g['parts'],g['solid'],under)]
    soft=g['soft'] or living(name)
    bends=[*(corners(looks[2],soft=soft) if g['body'] else [[]]*len(under)),*([[]]*len(rows) if g['given'] else corners(*looks[:2],soft=soft,hidden=g['hidden']))]
    alone={when: lines_alone(runs) for runs,when in ((g['parts'],bool(g['solid'])),(g['solid'],2))}
    inks=[*[icon_tones.BODY]*len(under),*tones,*[icon_tones.PLAIN]*len(g['solid'])]
    drawn=[(*row,bent,ink) for row,bent,ink in zip(rows,bends,inks)]
    for at in sorted(led,reverse=True):    # (a body that goes along a line is told right after it)
        i=len(under)+at
        drawn[i]=(*drawn[i][:4],icon_tones.BODY)
        drawn.insert(i+1,(under,2,led[at],[],icon_tones.BODY))
    for siblings,when,(kind,part,side,pts),bent,ink in drawn:
        if alone[when] and kind!='N':    # every line of such a sign keeps to the box by one rule, wherever it lies
            kind={'S':'L','U':'T'}.get(kind,kind)
        primitive,role=KINDS[kind]
        run=(kind,part,side,pts)
        internal=interior_run(run,siblings)
        held=held_end(next(r for r in siblings if r[3] is pts),siblings) if internal and primitive!='Circle' else None
        if held==-1:
            pts,bent=pts[::-1],[(len(pts)//3-at-n,n,least) for at,n,least in reversed(bent)]
        if kind in ('V', 'P'):
            pts = clockwise_shell(pts)
        if kind=='A' and any(r[0]=='J' and r[1]==part for r in g['parts']):
            role='ring'
        if (role=='axis' and primitive!='Cut') or kind=='F' and not side:
            side=0 if alone[when] or fitted(family) else FAR if kind=='F' else span*.32
        legs = kind=='Y'
        if kind=='F' and (len(pts)<4 or (len(pts)-1)%3 or pts[0]==pts[-1]):
            raise ValueError(f"{name}: expected an open chain of cubic segments")
        if primitive=='Arc':
            assert len(pts)>=3+2*legs and (len(pts)-2*legs)%3==0
        crown = getattr(side,'crown',1)
        legs = legs or crown==.5 or held is not None
        internal = internal or crown==0
        blob+=one(PRIMITIVES.index(primitive)+8*legs+16*(part in g["hidden"])+32*internal)+one(ROLES.index(role)+12*(ink+3*when))+one(part+16*(len(pts)//89))+one(len(pts)%89)+coord(side)
        straight=straights(primitive,pts)
        if straight:
            blob+=one(sum(straight))
        blob+=''.join(one(sum(bit<<i for i,bit in enumerate(straight[j:j+6]))) for j in range(0,len(straight),6))
        for i,(x,y) in enumerate(pts):
            if i%3 and straight and straight[i//3]:
                continue
            if primitive=='Arc' and (i-int(legs))%3==2 and i>=int(legs):
                blob+=word(round((x/pi+2)*1920))+word(round((y/pi+2)*1920))
            elif primitive=='Cubic':
                blob+=coord(x+2)+coord(y+2)
            else:
                blob+=coord(x)+coord(y)
        if primitive=='Cubic':
            blob+=one(len(bent))+''.join(one(v) for corner in bent for v in corner)
    return blob


# What a Pion function cannot be called: the words of the language, those that are words in some places alone among them.
KEYWORDS = frozenset("""as bench bench_loop break continue debug_assert else enum extern false fn for guard if impl import in
    is let match move mut pub return scope self spawn struct test trait true type use val while""".split())
# What `packages/invar_icons` calls its own functions by, beside those that begin with `invar_`.
TAKEN = frozenset(("icon_drawn", "icon_named", "icon_solid", "icon_name_start", "icon_index_word",
                   "named_index", "named_letters", "named_rails"))


def function(name):
    """The function that gives an icon: its name with `_` for `-`, and `icon_` before it where that is no name in Pion."""
    word = name.replace('-', '_')
    return f'icon_{word}' if word in KEYWORDS or word[0].isdigit() else word


def functions(names):
    """The function of each name. Two names of one function, or one that the package has already, are an error."""
    found = {}
    for name in names:
        word = function(name)
        if word in TAKEN or word.startswith('invar_'):
            raise ValueError(f'{name}: `{word}` is a function of the package already')
        if word in found:
            raise ValueError(f'{name} and {found[word]} are both `{word}`')
        found[word] = name
    return {name: word for word, name in found.items()}


def in_order(keys, first, was):
    """`keys` in the order of their numbers: `first`, then those there `was` in the order they were in, then the new ones by name."""
    first = list(first)
    stay = [n for n in dict.fromkeys(was) if n in keys and n not in first]
    return first+stay+sorted(set(keys)-{*first, *stay})


def numbered():
    """The names in the order of their numbers, those that every library has first. An icon keeps the number `data.pion` gives it:
    were they counted by name, a new one would turn the function of all after it, and every test that draws one would run again."""
    shared=[row[0] for row in read_map(ROOT/'scripts/desktop_icon_map.txt')]
    keys=set(names())
    assert set(shared)<=keys
    data=ROOT/'packages/invar_icons/src/data.pion'
    was=re.findall(r'(?m)^pub fn \w+\(\) -> Icon \{[^"]*"([a-z0-9-]+)"',data.read_text()) if data.exists() else []
    return in_order(keys,shared,was)


@cache
def compile_library():
    """The record of each drawing."""
    drawings = masters()
    tones = icon_tones.kept(drawings)
    if tones is None:
        raise ValueError("the tones are those of other drawings, run scripts/gen_invar_icons.py")
    return {name: record(name,g,*tones[name],off=drawings.get(name+'-off')) for name,g in drawings.items()}


@cache
def rails():
    """Both kinds of lookup use identical literals. Pion interns them, including a drawing used both ways."""
    return {name: icon_codec.literal(icon_codec.pack(record)) for name,record in compile_library().items()}


def _source_of(records):
    lookup=numbered()
    call=functions(lookup)
    place={n:i for i,n in enumerate(lookup)}
    lines=['// Generated by scripts/gen_invar_icons.py. One function for each name.']
    for n,i in place.items():
        if n.endswith('-filled'):
            base=n.removesuffix('-filled')
            if base not in place:
                raise ValueError(f'{n}: solid icon has no outline counterpart `{base}`')
            lines.append(f'pub fn {call[n]}() -> Icon {{ icon_solid({call[base]}(), {i}, "{n}") }}')
            continue
        if n in PAIRS and n+'-filled' not in place:
            raise ValueError(f'{n}: solid pair `{n}-filled` missing from icon catalog')
        rail=records[n]
        mass=f', mass={place[n+"-filled"]}' if n+"-filled" in place else ''
        lines.append(f'pub fn {call[n]}() -> Icon {{ icon_drawn({i}, "{n}", {rail}{mass}) }}')
    return '\n'.join(lines)+'\n'


@cache
def source():
    """The drawings: one function for each, so an app has those it calls for. Worked out once: a check asks for it with each rule."""
    return _source_of(rails())


def _lookup_source_of(records):
    place={n:i for i,n in enumerate(numbered())}
    names=sorted(n for n in place if not n.endswith('-filled'))
    # A literal ImmArray is static and linked only where it is read. An Array initializes at
    # package startup on native targets and would keep the whole set in a one-icon app.
    index=bytearray()
    letters=bytearray()
    for name in names:
        index.extend(len(letters).to_bytes(3,'little'))
        index.extend(place[name].to_bytes(2,'little'))
        index.extend((place.get(name+'-filled',-1)+1).to_bytes(2,'little'))
        letters.extend(name.encode('ascii'))
    index.extend(len(letters).to_bytes(3,'little'))
    return '\n'.join([
        '// Generated by scripts/gen_invar_icons.py. Only icon_named reaches these tables.',
        f'fn invar_count() -> Int {{ {len(place)} }}',
        f'let named_letters : String = "{letters.decode("ascii")}"',
        f'let named_index : String = {icon_codec.literal(index)}',
        'let named_rails : ImmArray[String] = [',
        *(f'  {records[n]},' for n in names),
        ']', ''])


def lookup_source():
    """Keep the dynamic index separate, so an app using the functions alone pays for none of it."""
    return _lookup_source_of(rails())


def browsing():
    """The list: what a page that shows them all needs, and nothing else does."""
    row={n:i for i in CATALOG for n in icon_catalog.names([i])}
    groups=list(GROUPS)
    table=lambda values: '  '+json.dumps(values)
    return '\n'.join([
        '// Generated by scripts/gen_invar_icons.py from scripts/invar_icons.txt.',
        '///| Every name of the set, in the order in which a browser shows them.',
        'pub fn invar_names() -> Array[String] {',table(names()),'}',
        '///| The categories.',
        'pub fn invar_groups() -> Array[String] {',table(groups),'}',
        '///| The icon that stands for each of them.',
        'pub fn invar_covers() -> Array[String] {',table(list(GROUPS.values())),'}',
        '///| The category of each of `invar_names`, as its place in `invar_groups`.',
        'pub fn invar_group_of() -> Array[Int] {',table([groups.index(row[n].group) for n in names()]),'}',
        '///| What else each of `invar_names` may be looked for by, the words apart by a space.',
        'pub fn invar_words() -> Array[String] {',table([' '.join(row[n].words) for n in names()]),'}'])+'\n'


FILES = {ROOT/'packages/invar_icons/src'/name: make
         for name,make in (('data.pion',source),('named.pion',lookup_source),('list.pion',browsing))}

if __name__=='__main__':
    if icon_tones.kept(masters()) is None:
        icon_tones.keep(masters())
    for path,make in FILES.items():
        path.write_text(make())
    print(f"{len(CATALOG)} icons and {len(PAIRS)} solid names")
