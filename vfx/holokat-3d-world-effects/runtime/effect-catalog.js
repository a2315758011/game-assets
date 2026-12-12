import * as THREE from 'three';

export const effectCatalog = [
  { id:"rain_shower", name:"Rain Shower", category:"Weather and atmosphere", description:"Slanted rain streaks fall into expanding shallow puddle rings.", duration:4, radius:3, style:"rain", color:"#a6bdc9", type:'vfx', authored:true, loop:true },
  { id:"waterfall_spray", name:"Waterfall Spray", category:"Water", description:"White droplets arc away from a water impact with a soft spray veil.", duration:3, radius:2.2, style:"spray", color:"#d3edf1", type:'vfx', authored:true, loop:true },
  { id:"falling_leaves", name:"Falling Leaves", category:"Foliage", description:"Ochre leaves tumble and settle in a light woodland breeze.", duration:8, radius:3, style:"leaves", color:"#cb9959", type:'vfx', authored:true, loop:true },
  { id:"drifting_petals", name:"Drifting Petals", category:"Foliage", description:"Pale pink petals turn and drift beneath a flowering tree.", duration:10, radius:2.5, style:"petals", color:"#dfb2ad", type:'vfx', authored:true, loop:true },
  { id:"floating_seeds", name:"Floating Seeds", category:"Foliage", description:"Fine dandelion seeds lift from meadow grass in a gentle breeze.", duration:12, radius:2.5, style:"seeds", color:"#e9e3cf", type:'vfx', authored:true, loop:true },
  { id:"creek_ripples", name:"Creek Ripples", category:"Water", description:"Thin silver ripples widen around pebbles in a shallow current.", duration:5, radius:2.5, style:"creek", color:"#abc9c8", type:'vfx', authored:true, loop:true },
  { id:"marsh_bubbles", name:"Marsh Bubbles", category:"Water", description:"Small bubbles rise and break across still marsh water.", duration:6, radius:2, style:"bubbles", color:"#a4b9a2", type:'vfx', authored:true, loop:true },
  { id:"chimney_embers", name:"Chimney Embers", category:"Fire and smoke", description:"A sparse trail of red and amber embers rises from a chimney socket.", duration:5, radius:2, style:"embers", color:"#eb9a59", type:'vfx', authored:true, loop:true },
  { id:"dust_gust", name:"Dust Gust", category:"Weather and atmosphere", description:"Low ribbons of pale dust move across a dry lane and disperse.", duration:7, radius:3, style:"gust", color:"#bfaa89", type:'vfx', authored:true, loop:true },
  { id:"mushroom_spores", name:"Mushroom Spores", category:"Foliage", description:"Fine warm spores lift and wander above a damp mushroom cluster.", duration:8, radius:1.5, style:"spores", color:"#c5c597", type:'vfx', authored:true, loop:true },
  { id:"roof_drips", name:"Roof Drips", category:"Water", description:"Intermittent drops fall from three eave points and ripple on the ground.", duration:4, radius:1.8, style:"drips", color:"#b0ced6", type:'vfx', authored:true, loop:true },
  { id:"snow_flurries", name:"Snow Flurries", category:"Weather and atmosphere", description:"Uneven snowflakes tumble through a slow crosswind.", duration:10, radius:3, style:"snow", color:"#e5e9e7", type:'vfx', authored:true, loop:true },
  { id:"watch_fire", name:"Watch Fire", category:"Fire and smoke", description:"A restrained orange flame, smoke and occasional embers for a roadside brazier.", duration:4, radius:1.5, style:"flame", color:"#eca565", type:'vfx', authored:true, loop:true },
  { id:"woodland_shafts", name:"Woodland Light Shafts", category:"Weather and atmosphere", description:"Slender, oblique shafts of warm light reveal drifting woodland dust.", duration:12, radius:3, style:"shafts", color:"#e2d3ad", type:'vfx', authored:true, loop:true },
  { id:"cave_dust", name:"Cave Dust", category:"Weather and atmosphere", description:"Pale stone grains settle through a cool shaft of light below a mine roof.", duration:9, radius:2, style:"cave", color:"#bbbdba", type:'vfx', authored:true, loop:true },
  { id:"pond_foam", name:"Pond Foam", category:"Water", description:"Loose pale foam rings circle slowly at a pond inlet.", duration:7, radius:2.5, style:"foam", color:"#d6dfcd", type:'vfx', authored:true, loop:true }
];

export const effectById = new Map(effectCatalog.map(effect => [effect.id, Object.freeze(effect)]));
