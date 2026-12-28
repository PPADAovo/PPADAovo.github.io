var _r={oak:"oak",spruce:"spruce",birch:"birch",jungle:"jungle",acacia:"acacia",dark_oak:"big_oak"},mc={andesite:"stone_andesite",polished_andesite:"stone_andesite_smooth",diorite:"stone_diorite",polished_diorite:"stone_diorite_smooth",granite:"stone_granite",polished_granite:"stone_granite_smooth",stone_brick:"stonebrick",stone_bricks:"stonebrick",mossy_stone_brick:"stonebrick_mossy",mossy_stone_bricks:"stonebrick_mossy",cracked_stone_bricks:"stonebrick_cracked",mossy_cobblestone:"cobblestone_mossy",deepslate_tile:"deepslate_tiles",deepslate_brick:"deepslate_bricks",mud_brick:"mud_bricks",tuff_brick:"tuff_bricks",brick:"brick",bricks:"brick",smooth_quartz:"quartz_block_bottom",dead_brain_coral_block:"coral_pink_dead",dead_tube_coral_block:"coral_blue_dead",dead_bubble_coral_block:"coral_purple_dead",dead_fire_coral_block:"coral_red_dead",dead_horn_coral_block:"coral_yellow_dead",note_block:"noteblock",terracotta:"hardened_clay",smooth_sandstone:"sandstone_top",glass:"glass",iron_block:"iron_block",flowering_azalea_leaves:"azalea_leaves_flowers",packed_mud:"packed_mud",soul_sand:"soul_sand",honeycomb_block:"honeycomb",nether_brick:"nether_brick",nether_bricks:"nether_brick",dirt:"dirt",coarse_dirt:"coarse_dirt",moss_block:"moss_block",prismarine:"prismarine_rough",dripstone_block:"dripstone_block",mushroom_stem:"mushroom_block_skin_stem",brown_mushroom_block:"mushroom_block_skin_brown",red_mushroom_block:"mushroom_block_skin_red",purpur:"purpur_block",quartz:"quartz_block_side",smooth_stone:"stone_slab_top",netherite_block:"netherite_block",target:"target_side"},Yu={azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",orange_tulip:"flower_tulip_orange",white_tulip:"flower_tulip_white",pink_tulip:"flower_tulip_pink",poppy:"flower_rose",dandelion:"flower_dandelion",blue_orchid:"flower_blue_orchid",allium:"flower_allium",oxeye_daisy:"flower_oxeye_daisy",cornflower:"flower_cornflower",lily_of_the_valley:"flower_lily_of_the_valley",short_grass:"tallgrass",fern:"fern",dead_bush:"deadbush",cobweb:"web",sweet_berry_bush:"sweet_berry_bush_stage3",spruce_sapling:"sapling_spruce",oak_sapling:"sapling_oak",cherry_sapling:"cherry_sapling",birch_sapling:"sapling_birch",jungle_sapling:"sapling_jungle",acacia_sapling:"sapling_acacia",dark_oak_sapling:"sapling_roofed_oak",rose_bush:["double_plant_rose_bottom","double_plant_rose_top"],lilac:["double_plant_syringa_bottom","double_plant_syringa_top"],peony:["double_plant_paeonia_bottom","double_plant_paeonia_top"],large_fern:["double_plant_fern_bottom","double_plant_fern_top"],tall_grass:["double_plant_grass_bottom","double_plant_grass_top"],sunflower:["double_plant_sunflower_bottom","double_plant_sunflower_top"],sugar_cane:"reeds",red_mushroom:"mushroom_red",brown_mushroom:"mushroom_brown",wheat:"wheat_stage_7",vine:"vine",seagrass:"seagrass",fire:"fire_0"},Xn=i=>Yu[i]||(/_coral$/.test(i)?"coral_plant":null),ms=i=>i.replace("light_gray","silver");function $u(i){if(mc[i])return mc[i];let e;return(e=i.match(/^(.+)_planks$/))?_r[e[1]]?"planks_"+_r[e[1]]:i:(e=i.match(/^(.+)_(wool|carpet)$/))?"wool_colored_"+ms(e[1]):(e=i.match(/^(.+)_concrete$/))?"concrete_"+ms(e[1]):(e=i.match(/^(.+)_concrete_powder$/))?"concrete_powder_"+ms(e[1]):(e=i.match(/^(.+)_terracotta$/))&&!/glazed/.test(i)?"hardened_clay_stained_"+ms(e[1]):(e=i.match(/^(.+)_stained_glass$/))?"glass_"+ms(e[1]):(e=i.match(/^(oak|spruce|birch|jungle|acacia|dark_oak)_leaves$/))?"leaves_"+_r[e[1]]:i}var Zu=i=>/^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|bamboo|crimson|warped)$/.test(i),gc=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|pressure_plate|button)$/,"");return e===i?i:Zu(e)?e+"_planks":e},Ju=["front","back","left","right"],_c={front:"back",back:"front",left:"right",right:"left"},Ct=i=>i.split("+").find(e=>Ju.includes(e))||"",gs=i=>(i.match(/axis_([xyz])/)||[])[1]||"y";function gr(i,e=""){i=gc(i);let t=l=>({u:l,d:l,front:l,back:l,left:l,right:l}),n=(l,h,o=h)=>({...t(l),u:h,d:o}),s;if((s=i.match(/^(stripped_)?(.+)_(log|wood|stem|hyphae)$/))&&i!=="mushroom_stem"){let[,l,h,o]=s,c=_r[h],p=l?/mangrove|cherry|pale_oak/.test(h)?"stripped_"+h+"_log_side":"stripped_"+h+"_"+(o==="wood"?"log":o):c?"log_"+c:h+"_log_side",f=l?"stripped_"+h+"_"+(o==="wood"?"log":o)+"_top":c?"log_"+c+"_top":h+"_log_top";if(/wood|hyphae/.test(o))return t(p);let d=t(p);for(let g of{x:["left","right"],y:["u","d"],z:["front","back"]}[gs(e)])d[g]=f;return d}let r=Ct(e)||"front",a=(l,h,o,c,p=h)=>({...n(h,o,c),[r]:l,[_c[r]]:p});switch(i){case"podzol":return n("dirt_podzol_side","dirt_podzol_top","dirt");case"grass_block":return n("grass_side_carried","grass_top","dirt");case"dirt_path":return n("grass_path_side","grass_path_top","dirt");case"farmland":return n("dirt","farmland_wet","dirt");case"sandstone":return n("sandstone_normal","sandstone_top","sandstone_bottom");case"hay_block":{let l=t("hay_block_side");for(let h of{x:["left","right"],y:["u","d"],z:["front","back"]}[gs(e)])l[h]="hay_block_top";return l}case"barrel":return/up/.test(e)||!Ct(e)?n("barrel_side","barrel_top","barrel_bottom"):{...t("barrel_side"),[r]:"barrel_top",[_c[r]]:"barrel_bottom"};case"loom":return a("loom_front","loom_side","loom_top","loom_bottom");case"crafting_table":return a("crafting_table_front","crafting_table_side","crafting_table_top","planks_oak");case"bookshelf":return n("bookshelf","planks_oak");case"chiseled_bookshelf":return a("chiseled_bookshelf_occupied","chiseled_bookshelf_side","chiseled_bookshelf_top","chiseled_bookshelf_top");case"furnace":return a("furnace_front_off","furnace_side","furnace_top","furnace_top");case"smoker":return a("smoker_front_off","smoker_side","smoker_top","smoker_bottom");case"blast_furnace":return a("blast_furnace_front_off","blast_furnace_side","blast_furnace_top","blast_furnace_top");case"cartography_table":return a("cartography_table_side3","cartography_table_side1","cartography_table_top","planks_big_oak");case"fletching_table":return a("fletcher_table_side1","fletcher_table_side2","fletcher_table_top","planks_birch");case"smithing_table":return a("smithing_table_front","smithing_table_side","smithing_table_top","smithing_table_bottom");case"beehive":return a("beehive_front","beehive_side","beehive_top","beehive_top");case"composter":return n("composter_side","composter_top","composter_bottom");case"hopper":return n("hopper_outside","hopper_top");case"cauldron":case"water_cauldron":return n("cauldron_side","cauldron_top","cauldron_bottom");case"scaffolding":return n("scaffolding_side","scaffolding_top","scaffolding_bottom");case"redstone_lamp":return t(/lit/.test(e)?"redstone_lamp_on":"redstone_lamp_off");case"water":return t("water_still_grey");case"dispenser":{let l=/(^|\+)up/.test(e)?"u":/(^|\+)down/.test(e)?"d":"";return l?{...t("furnace_top"),[l]:"dispenser_front_vertical"}:a("dispenser_front_horizontal","furnace_side","furnace_top","furnace_top")}case"redstone_wire":return t("redstone_dust_cross");case"repeater":case"comparator":return n("stone_slab_top",i+"_off");case"piston":return n("piston_side","planks_oak","piston_bottom");case"sticky_piston":return n("piston_side","piston_top_sticky","piston_bottom");case"lava":return t("lava_still");case"honey_block":return n("honey_side","honey_top","honey_bottom");case"lever":return t("lever");case"redstone_torch":return t("redstone_torch_on");case"tnt":return n("tnt_side","tnt_top","tnt_bottom");case"melon":return n("melon_side","melon_top");case"pumpkin":return n("pumpkin_side","pumpkin_top");case"carved_pumpkin":return a("pumpkin_face_off","pumpkin_side","pumpkin_top","pumpkin_top");case"jack_o_lantern":return a("pumpkin_face_on","pumpkin_side","pumpkin_top","pumpkin_top");case"bamboo_block":return n("bamboo_block","bamboo_block_top");case"quartz_block":return n("quartz_block_side","quartz_block_top");case"quartz_pillar":return n("quartz_block_lines","quartz_block_lines_top");case"chiseled_tuff":return n("chiseled_tuff","chiseled_tuff_top");case"deepslate":return n("deepslate","deepslate_top");case"basalt":return n("basalt_side","basalt_top");case"polished_basalt":return n("polished_basalt_side","polished_basalt_top");case"blackstone":return n("blackstone","blackstone_top");case"ochre_froglight":return n("ochre_froglight_side","ochre_froglight_top");case"cactus":return n("cactus_side","cactus_top","cactus_bottom");case"tinted_glass":return t("tinted_glass")}if(s=i.match(/^(.+)_trapdoor$/))return t(i==="oak_trapdoor"?"trapdoor":i);if(s=i.match(/^(.+)_door$/)){let l=e.includes("upper")?"upper":"lower",h=s[1]==="oak"?"wood":s[1];return t(/^(wood|spruce|birch|jungle|acacia|dark_oak|iron)$/.test(h)?"door_"+h+"_"+l:s[1]+"_door_"+(l==="upper"?"top":"bottom"))}return t($u(i))}var _s="#77ab2f",Ku="#8fbf5a",hi=i=>/^redstone_dust/.test(i)?"#e0180f":/^(grass_top|tallgrass|fern|double_plant_(fern|grass)_(top|bottom))$/.test(i)?Ku:{leaves_oak:_s,leaves_jungle:_s,leaves_acacia:_s,leaves_big_oak:_s,vine:_s,leaves_birch:"#80a755",leaves_spruce:"#619961",mangrove_leaves:"#92c648",water_still_grey:"#3f76e4"}[i]||"";var xc={left:[-1,0],right:[1,0],front:[0,-1],back:[0,1]},vc={front:["left","right"],back:["left","right"],left:["front","back"],right:["front","back"]},xs=i=>/(^|_)chest$/.test(i)&&i!=="ender_chest";function vs(i,e,t){let n=xs(i)&&!/(^|\+)single/.test(e||"")&&Ct(e||"");if(!n||!vc[n])return"";let[s,r]=vc[n],a=h=>{let o=t(xc[r][0]*h,xc[r][1]*h);return!!o&&o[3]===i&&Ct(o[4]||"")===n&&!/(^|\+)single/.test(o[4]||"")},l=0;for(;l<128&&a(-l-1);)l++;return l%2?s:a(1)?r:""}function Ao(i){let e=new Map(i.filter(t=>xs(t[3])).map(t=>[t[0]+","+t[1]+","+t[2],t]));return i.map(t=>!e.size||!xs(t[3])?t[3]:t[3]+(vs(t[3],t[4],(n,s)=>e.get(t[0]+n+","+t[1]+","+(t[2]+s)))?":big":":small"))}var bc=i=>String(i).replace(/:(big|small)$/,"");function Ai(i,e){if(!/:(big|small)$/.test(e||""))return s=>s[3]===e;let t=Ao(i),n=new Set(i.filter((s,r)=>t[r]===e));return s=>n.has(s)}var ju=/(lantern|torch|candle|chain|banner|tulip|bluet|orchid|allium|cornflower|daisy|lilac|peony|sunflower|rose_bush|poppy|dandelion|fern|grass|bush|azalea|vine|bamboo|sapling|flower_pot|ladder|lever|head|skull|pickle|roots|petals|berries)$/;function Qu(i,e){return e?e===i?!0:/pane$|wall$|iron_bars$/.test(e)?i!=="iron_bars":/_fence_gate$/.test(e)?!0:!ju.test(e)&&!/(door|carpet|water|leaves|slab|stairs|campfire|lectern|sign|banner|button|path)$/.test(e):!1}function Eo(i,e){let t={left:[-1,0],right:[1,0],front:[0,-1],back:[0,1]};return Object.keys(t).filter(n=>Qu(i,e(...t[n])))}function yc(i,e,t,n,s,r=1,a=!0,l=""){let h=t.split("+")[0],o=(c,p,f,d,g,S,_,m="plain")=>i(c,p,f,d,g,S,_,m);if(e.endsWith("pane")||e.endsWith("_wall")||e==="iron_bars"){let M=function(R,A,P,x){if(d){for(let u of[0,.45,.94])o(R,u,A,P,u+.06,x,"#c9c8c3");for(let u of[.06,.5,.94]){let v=R+(P-R)*u,T=A+(x-A)*u;o(v-.034,0,T-.034,v+.034,1,T+.034,"#d4d7d5")}}else if(i(R,0,A,P,1,x),!f&&!n(0,0,1)&&i(R,.969,A,P,1,x,"#b4bec6","rim"),e==="glass_pane"){let u=P-R>x-A;i(R,0,A,P,.045,x,"#c4d6de","plain"),u?i(R,0,A,R+.045,1,x,"#c4d6de","plain"):i(R,0,A,P,1,A+.045,"#c4d6de","plain")}},c=Eo(e,n),p=R=>c.includes(R),f=e.endsWith("_wall"),d=e==="iron_bars",g=f?.25:.4375,S=1-g,_=p("left")||p("right"),m=p("front")||p("back");(_||!m)&&M(p("left")?0:g,g,p("right")?1:S,S),m&&M(g,p("front")?0:g,S,p("back")?1:S),f&&(_===m||c.length!==2)&&i(.1875,0,.1875,.8125,1,.8125)}else if(e.endsWith("_fence")){let c=Eo(e,n),p=f=>c.includes(f);i(.375,0,.375,.625,1,.625);for(let[f,d]of[[.375,.5625],[.75,.9375]])p("left")&&i(0,f,.4375,.375,d,.5625),p("right")&&i(.625,f,.4375,1,d,.5625),p("front")&&i(.4375,f,0,.5625,d,.375),p("back")&&i(.4375,f,.625,.5625,d,1)}else if(e.endsWith("_fence_gate")){let c=/left|right/.test(h),p=(f,d,g,S)=>c?i(.44,d,f,.56,S,g):i(f,d,.44,g,S,.56);for(let f of[0,.875])p(f,.31,f+.125,1);for(let f of[.38,.75])p(.125,f,.875,f+.18);p(.42,.38,.58,.93)}else if(e.endsWith("_banner")){let c=h==="back"||h==="right",p=/left|right/.test(h),f=(d,g,S,_,m,M)=>{let R=c?.02:.93-m,A=c?.07+m:.98;p?o(R,g,d,A,_,S,M):o(d,g,R,S,_,A,M)};if(e==="brown_banner"){f(.04,0,.96,1,0,"#a35a2b");for(let d of[.14,.33,.52,.71])f(d,.08,d+.13,.92,.01,"#efe6d6")}else e==="black_banner"?(f(.04,.02,.96,.98,0,"#2a2326"),f(.2,.2,.8,.8,.01,"#efe9dd"),f(.36,.36,.64,.64,.02,"#2a2326")):f(.04,0,.96,1,0,{red_banner:"#b52d27",white_banner:"#f0f0ec",orange_banner:"#f39a2b"}[e]||"#8a8f97")}else if(e==="lectern"){i(0,0,0,1,.125,1),i(.25,.125,.25,.75,.86,.75);let c={left:[0,0,.45,1],right:[.55,0,1,1],back:[0,.55,1,1]}[h]||[0,0,1,.45];i(0,.8,0,1,.98,1),i(c[0],.98,c[1],c[2],1.1,c[3])}else if(/torch$/.test(e)){let c={left:[.36,0],right:[-.36,0],front:[0,.36],back:[0,-.36]}[h]||[0,0],p=h?.2:0;o(.44+c[0],p,.44+c[1],.56+c[0],p+.56,.56+c[1],"#8a6136"),o(.43+c[0],p+.56,.43+c[1],.57+c[0],p+.7,.57+c[1],"#ffd76a","glow")}else if(/candle$/.test(e))o(.42,0,.42,.58,.36,.58,"#eedfae"),o(.47,.36,.47,.53,.5,.53,"#ffd76a","glow");else if(e==="chain")/left|right/.test(h)?o(0,.45,.45,1,.55,.55,"#3d4454"):/front|back/.test(h)?o(.45,.45,0,.55,.55,1,"#3d4454"):o(.44,0,.44,.56,1,.56,"#3d4454");else if(/campfire$/.test(e)){for(let c of[.06,.69])o(0,0,c,1,.25,c+.25,"#5d4326","wood");for(let c of[.06,.69])o(c,.19,0,c+.25,.44,1,"#5d4326","wood");o(.3,.2,.3,.7,.62,.7,"#ffb347","glow")}else if(/^(rose_bush|lilac|peony|sunflower|blue_orchid|allium|cornflower|oxeye_daisy|lily_of_the_valley|fern|large_fern|short_grass|tall_grass|dead_bush|flowering_azalea|sweet_berry_bush|pink_petals|.*_sapling|bamboo)$/.test(e)){let c={rose_bush:"#d8312b",lilac:"#c79bd6",peony:"#e6b7e0",sunflower:"#f5c928",blue_orchid:"#37b6e8",allium:"#b661d0",cornflower:"#5a7fe6",oxeye_daisy:"#f4f4ee",lily_of_the_valley:"#ffffff",flowering_azalea:"#d977c9",sweet_berry_bush:"#c33a2c",pink_petals:"#f3a9cf"}[e],p=e==="dead_bush"?"#84603b":"#5c9a3a";if(e==="pink_petals")o(.05,0,.05,.95,.06,.95,c);else{let f=/bush|lilac|peony|fern|grass|azalea/.test(e);if(e==="bamboo")o(.42,0,.42,.58,1,.58,"#6fa32f");else for(let[d,g]of f?[[.25,.3],[.7,.25],[.5,.55],[.28,.75],[.74,.7]]:[[.5,.5]])o(d-.06,0,g-.06,d+.06,.62+(d*7+g*3)%.25,g+.06,p);if(c)for(let[d,g,S]of f?[[.25,.7,.3],[.7,.85,.25],[.5,.95,.55],[.28,.6,.75],[.74,.8,.7]]:[[.5,.68,.5]])o(d-.13,g-.1,S-.13,d+.13,g+.1,S+.13,c)}}else if(e.endsWith("trapdoor"))if(t.includes("open")){let c=/left|right/.test(h),p=/left|front/.test(h),f=(d,g,S,_,m=0,M=.1875,R,A)=>{let P=p?1-M:m,x=p?1-m:M;c?i(P,g,d,x,_,S,R,A):i(d,g,P,S,_,x,R,A)};if(e==="acacia_trapdoor"){for(let d of[0,.84])f(0,d,1,d+.16);for(let d=0;d<5;d++)f(d*.222,.16,d*.222+.112,.84)}else if(e==="mangrove_trapdoor"){f(0,0,1,1),a?f(.325,.325,.675,.675,.186,.193,"#fffdeb","glow"):f(.325,.325,.675,.675,.186,.193,"#5a1d18","plain");for(let d of[.1,.82])f(d,.1,d+.08,.9,.188,.21,"#a14c37","plain"),f(.1,d,.9,d+.08,.188,.21,"#b45040","plain")}else f(0,0,1,1)}else{let c=t.includes("top")?.8125:0;i(0,c,0,1,c+.1875,1)}else if(e==="redstone_lamp"){o(.04,.04,.04,.96,.96,.96,"#ffd793","glow");for(let c of[0,.93])for(let p of[0,.93])o(c,0,p,c+.07,1,p+.07,"#7a4526"),o(0,c,p,1,c+.07,p+.07,"#7a4526"),o(c,p,0,c+.07,p+.07,1,"#7a4526");for(let c of[.02,.94])o(.46,0,c,.54,1,c+.04,"#a5642f"),o(0,.46,c,1,.54,c+.04,"#a5642f"),o(c,0,.46,c+.04,1,.54,"#a5642f"),o(c,.46,0,c+.04,.54,1,"#a5642f")}else if(e==="flower_pot"){if(o(.32,0,.32,.68,.31,.68,"#a94e32"),o(.28,.27,.28,.72,.39,.72,"#c26746"),o(.32,.39,.32,.68,.395,.68,"#553622"),/tulip|orchid|poppy|dandelion|daisy|cornflower|fern|sapling|azalea|bamboo|cactus/.test(t)){let c={red_tulip:"#e23b2e",orange_tulip:"#f08a2c",white_tulip:"#f2f2ee",pink_tulip:"#eab3d8",blue_orchid:"#37b6e8",poppy:"#e2352c",dandelion:"#f6d430",oxeye_daisy:"#f4f4ee",cornflower:"#5a7fe6"}[t];if(o(.46,.39,.46,.54,.86,.54,"#4f8f35"),c)o(.37,.8,.37,.63,1.02,.63,c);else for(let[p,f]of[[.32,.4],[.68,.36],[.4,.68],[.64,.64],[.5,.5]])o(p-.12,.55,f-.12,p+.12,.95,f+.12,"#5c9a3a")}if(t==="dead_bush"||t==="allium")if(o(.46,.39,.46,.54,1,.54,t==="dead_bush"?"#764527":"#56813b"),t==="allium")o(.3,.8,.3,.7,1.12,.7,"#b661a4");else for(let c=0;c<4;c++){let p=(c%2?1:-1)*(.08+.065*(c>>1));o(.46+p,.53+c*.08,.45,.54+p,.68+c*.09,.55,"#84603b")}}else if(/tulip|poppy|bluet|dandelion/.test(e)){let c={orange_tulip:"#ffaf25",red_tulip:"#ff3522",poppy:"#fc3636",dandelion:"#ffe559"}[e]||"#fffde6",p=e==="poppy"?.51:.68;o(.467,0,.467,.533,p,.533,"#579936");for(let f of[-1,1])for(let d=0;d<3;d++){let g=.5+f*(.09+.082*d);o(g-.081,.08+d*.089,.39,g+.081,.24+d*.089,.6,"#74ba37")}for(let[f,d]of[[.5,.38],[.5,.62],[.38,.5],[.62,.5]])o(f-.104,p-.07,d-.105,f+.104,p+(e.endsWith("tulip")?.25:.097),d+.105,c);o(.416,p,.416,.584,p+.12,.584,"#ffcf43")}else if(e.endsWith("leaves")){let c=e==="cherry_leaves",p=c?["#f9babc","#fab1bc","#ee919f","#e98191"]:/birch|azalea|spruce/.test(e)?["#6f8a3c","#83a047","#5d7a35","#93ab55","#4f6b2f"]:["#619a2b","#8ac631","#61992b","#90bf40","#527f25"];c?o(.08,.02,.08,.92,.98,.92,"#e28091"):i(.04,0,.04,.96,1,.96);let f=()=>(s=s*16807%2147483647,s/2147483647),d=Math.min(138,Math.floor(18e3/r));for(let g=0;g<d;g++){let S=g*2.4,_=f()*.99,m=(.53+f()*.2)*(1-.62*(_-.5)**2),M=.5+Math.cos(S)*m,R=.5+Math.sin(S)*m,A=.048+f()*.085;o(M-A,_-A,R-A,M+A,_+A,R+A,p[Math.floor(f()*p.length)])}}else if(e==="lantern"){let c=t.includes("hanging")||!t?.05:-.2;o(.32,.26+c,.32,.68,.66+c,.68,"#ffe9a0","glow");for(let p of[.2,.66])o(.29,p+c,.29,.71,p+.07+c,.71,"#554a43");o(.4,.73+c,.4,.6,.84+c,.6,"#4c423d"),c>0&&o(.46,.84,.46,.54,1,.54,"#4c423d")}else if(e==="decorated_pot")o(.08,0,.08,.92,.84,.92,"#a8553a"),o(.28,.84,.28,.72,.92,.72,"#8f4530"),o(.22,.92,.22,.78,1.06,.78,"#a8553a");else if(xs(e)||e==="ender_chest"){let c=l,p=["front","back","left","right"].find(M=>t.split("+").includes(M))||"front",f=c==="left"?0:.04,d=c==="right"?1:.96,g=c==="front"?0:.04,S=c==="back"?1:.96;o(f,0,g,d,.85,S,e==="ender_chest"?"#22383a":"#ad642c","wood"),o(f&&.03,.52,g&&.03,d<1?.97:1,.57,S<1?.97:1,"#54351f");let[_,m]=c?c==="right"||c==="back"?[.94,1]:[0,.06]:[.44,.56];p==="front"?o(_,.41,0,m,.66,.05,"#dfbc73"):p==="back"?o(_,.41,.95,m,.66,1,"#dfbc73"):p==="left"?o(0,.41,_,.05,.66,m,"#dfbc73"):o(.95,.41,_,1,.66,m,"#dfbc73")}else if(e==="ladder"&&h==="left"){for(let c of[.12,.78])o(.91,0,c,1,1,c+.1,"#92532e");for(let c of[.18,.5,.82])o(.89,c,.12,.98,c+.09,.88,"#b77c49")}else return!1;return!0}var Jg=Number.isInteger;function Mc(i,e=""){let t={gray_concrete:"concrete_gray",cyan_concrete:"concrete_cyan",polished_deepslate_wall:"polished_deepslate",polished_andesite:"stone_andesite_smooth",polished_granite:"stone_granite_smooth",stone_slab:"stone_slab_top",andesite_slab:"stone_andesite",jungle_planks:"planks_jungle",grass_block:"grass_top",azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",poppy:"flower_rose",oak_leaves:"leaves_oak_opaque",water:"water_still",dark_oak_door:e.includes("upper")?"door_dark_oak_upper":"door_dark_oak_lower"};return i.startsWith("smooth_quartz")?"quartz_block_bottom":/_(wool|carpet)$/.test(i)?"wool_colored_"+i.replace(/_(wool|carpet)$/,"").replace("light_gray","silver"):i.includes("stained_glass")?"glass_"+i.split("_stained")[0]:t[i]||i}var Sc=document.documentElement.dataset.bedrock==="1";var sh=0,ol=1,rh=2;var vi=1,ah=2,os=3,ni=0,qt=1,an=2,bi=0,ls=1,js=2,ll=3,cl=4,oh=5;var yi=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,hl=204,ul=205,_h=206,gh=207,xh=208,vh=209,bh=210,yh=211,Mh=212,Sh=213,wh=214,Jr=0,Kr=1,jr=2,Yi=3,Qr=4,ea=5,ta=6,na=7,Qs=0,Th=1,Ah=2,Rn=0,dl=1,fl=2,pl=3,ml=4,_l=5,gl=6,xl=7;var vl=300,Gn=301,ii=302,er=303,tr=304,Jn=1e3,yn=1001,ia=1002,ht=1003,Aa=1004;var bl=1005;var Xt=1006,Eh=1007;var $t=1008;var Ot=1009,yl=1010,Ml=1011,cs=1012,Ea=1013,_n=1014,tn=1015,gn=1016,Ra=1017,Ca=1018,Mi=1020,Sl=35902,wl=35899,Tl=1021,Al=1022,Yt=1023,Sn=1026,Cn=1027,Ia=1028,Pa=1029,si=1030,La=1031;var Da=1033,nr=33776,ir=33777,sr=33778,rr=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,ka=36196,Ba=37492,za=37496,Va=37488,Ga=37489,ar=37490,Ha=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,$a=37812,Za=37813,Ja=37814,Ka=37815,ja=37816,Qa=37817,eo=37818,to=37819,no=37820,io=37821,so=36492,ro=36494,ao=36495,oo=36283,lo=36284,or=36285,co=36286;var Cs=2300,sa=2301,Yr=2302,Qo=2303,el=2400,tl=2401,nl=2402;var Rh=3200;var hs=0,Ch=1,Hn="",bt="srgb",Is="srgb-linear",Ps="linear",ct="srgb";var $r=7680;var Ih=519,Ph=512,Lh=513,Dh=514,El=515,Nh=516,Uh=517,Rl=518,Cl=519,Il=35044;var Pl="300 es",sn=2e3,$i=2001;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(td.Float16Array=Float16Array);function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=Zi("canvas");return i.style.display="block",i}var wc={},Ji=null;function Ls(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function Oh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Oh(i);let e="THREE."+i.shift();if(Ji)Ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Oh(i);let e="THREE."+i.shift();if(Ji)Ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mn(...i){let e=i.join(" ");e in wc||(wc[e]=!0,Xe(...i))}function kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bh={[Jr]:Jr,[jr]:ta,[Qr]:Qr,[Yi]:ea,[Kr]:Kr,[ta]:jr,[na]:na,[ea]:Yi},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,ra=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function Co(i,e,t){return(1-t)*i+t*e}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],o=n[s+1],c=n[s+2],p=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],S=r[a+3];if(p!==S||h!==f||o!==d||c!==g){let _=h*f+o*d+c*g+p*S;_<0&&(f=-f,d=-d,g=-g,S=-S,_=-_);let m=1-l;if(_<.9995){let M=Math.acos(_),R=Math.sin(M);m=Math.sin(m*M)/R,l=Math.sin(l*M)/R,h=h*m+f*l,o=o*m+d*l,c=c*m+g*l,p=p*m+S*l}else{h=h*m+f*l,o=o*m+d*l,c=c*m+g*l,p=p*m+S*l;let M=1/Math.sqrt(h*h+o*o+c*c+p*p);h*=M,o*=M,c*=M,p*=M}}e[t]=h,e[t+1]=o,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],h=n[s+1],o=n[s+2],c=n[s+3],p=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=l*g+c*p+h*d-o*f,e[t+1]=h*g+c*f+o*p-l*d,e[t+2]=o*g+c*d+l*f-h*p,e[t+3]=c*g-l*p-h*f-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,o=l(n/2),c=l(s/2),p=l(r/2),f=h(n/2),d=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=f*c*p+o*d*g,this._y=o*d*p-f*c*g,this._z=o*c*g+f*d*p,this._w=o*c*p-f*d*g;break;case"YXZ":this._x=f*c*p+o*d*g,this._y=o*d*p-f*c*g,this._z=o*c*g-f*d*p,this._w=o*c*p+f*d*g;break;case"ZXY":this._x=f*c*p-o*d*g,this._y=o*d*p+f*c*g,this._z=o*c*g+f*d*p,this._w=o*c*p-f*d*g;break;case"ZYX":this._x=f*c*p-o*d*g,this._y=o*d*p+f*c*g,this._z=o*c*g-f*d*p,this._w=o*c*p+f*d*g;break;case"YZX":this._x=f*c*p+o*d*g,this._y=o*d*p+f*c*g,this._z=o*c*g-f*d*p,this._w=o*c*p-f*d*g;break;case"XZY":this._x=f*c*p-o*d*g,this._y=o*d*p-f*c*g,this._z=o*c*g+f*d*p,this._w=o*c*p+f*d*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],o=t[2],c=t[6],p=t[10],f=n+l+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(c-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+c)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,o=t._z,c=t._w;return this._x=n*c+a*l+s*o-r*h,this._y=s*c+a*h+r*l-n*o,this._z=r*c+a*o+n*h-s*l,this._w=a*c-n*l-s*h-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-t;if(l<.9995){let o=Math.acos(l),c=Math.sin(o);h=Math.sin(h*o)/c,t=Math.sin(t*o)/c,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,o=2*(a*s-l*n),c=2*(l*t-r*s),p=2*(r*n-a*t);return this.x=t+h*o+a*p-l*c,this.y=n+h*c+l*o-r*p,this.z=s+h*p+r*c-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new W,Tc=new Tn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,h,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,o)}set(e,t,n,s,r,a,l,h,o){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],o=n[1],c=n[4],p=n[7],f=n[2],d=n[5],g=n[8],S=s[0],_=s[3],m=s[6],M=s[1],R=s[4],A=s[7],P=s[2],x=s[5],u=s[8];return r[0]=a*S+l*M+h*P,r[3]=a*_+l*R+h*x,r[6]=a*m+l*A+h*u,r[1]=o*S+c*M+p*P,r[4]=o*_+c*R+p*x,r[7]=o*m+c*A+p*u,r[2]=f*S+d*M+g*P,r[5]=f*_+d*R+g*x,r[8]=f*m+d*A+g*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8];return t*a*c-t*l*o-n*r*c+n*l*h+s*r*o-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8],p=c*a-l*o,f=l*h-c*r,d=o*r-a*h,g=t*p+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*o-c*n)*S,e[2]=(l*n-s*a)*S,e[3]=f*S,e[4]=(c*t-s*h)*S,e[5]=(s*r-l*t)*S,e[6]=d*S,e[7]=(n*h-o*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let h=Math.cos(r),o=Math.sin(r);return this.set(n*h,n*o,-n*(h*a+o*l)+a+e,-s*o,s*h,-s*(-o*a+h*l)+l+t,0,0,1),this}scale(e,t){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(e,t)),this}rotate(e){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new $e,Ac=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:Ac,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ac,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var st=sd();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=Zi("canvas")),Ei.width=e.width,Ei.height=e.height;let s=Ei.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rd=0,Ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var ad=0,Do=new W,Ft=class i extends wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Xt,a=$t,l=Yt,h=Ot,o=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Si(),this.name="",this.source=new Ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=vl;Ft.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,o=h[0],c=h[4],p=h[8],f=h[1],d=h[5],g=h[9],S=h[2],_=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(p-S)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+S)<.1&&Math.abs(g+_)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(o+1)/2,A=(d+1)/2,P=(m+1)/2,x=(c+f)/4,u=(p+S)/4,v=(g+_)/4;return R>A&&R>P?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=x/n,r=u/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=x/s,r=v/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=u/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((_-g)*(_-g)+(p-S)*(p-S)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(_-g)/M,this.y=(p-S)/M,this.z=(f-c)/M,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=e,h.height=t,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ki(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_i=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,h,o,c,p,f,d,g,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,o,c,p,f,d,g,S,_)}set(e,t,n,s,r,a,l,h,o,c,p,f,d,g,S,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=h,m[2]=o,m[6]=c,m[10]=p,m[14]=f,m[3]=d,m[7]=g,m[11]=S,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),o=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*c,d=a*p,g=l*c,S=l*p;t[0]=h*c,t[4]=-h*p,t[8]=o,t[1]=d+g*o,t[5]=f-S*o,t[9]=-l*h,t[2]=S-f*o,t[6]=g+d*o,t[10]=a*h}else if(e.order==="YXZ"){let f=h*c,d=h*p,g=o*c,S=o*p;t[0]=f+S*l,t[4]=g*l-d,t[8]=a*o,t[1]=a*p,t[5]=a*c,t[9]=-l,t[2]=d*l-g,t[6]=S+f*l,t[10]=a*h}else if(e.order==="ZXY"){let f=h*c,d=h*p,g=o*c,S=o*p;t[0]=f-S*l,t[4]=-a*p,t[8]=g+d*l,t[1]=d+g*l,t[5]=a*c,t[9]=S-f*l,t[2]=-a*o,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let f=a*c,d=a*p,g=l*c,S=l*p;t[0]=h*c,t[4]=g*o-d,t[8]=f*o+S,t[1]=h*p,t[5]=S*o+f,t[9]=d*o-g,t[2]=-o,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,d=a*o,g=l*h,S=l*o;t[0]=h*c,t[4]=S-f*p,t[8]=g*p+d,t[1]=p,t[5]=a*c,t[9]=-l*c,t[2]=-o*c,t[6]=d*p+g,t[10]=f-S*p}else if(e.order==="XZY"){let f=a*h,d=a*o,g=l*h,S=l*o;t[0]=h*c,t[4]=-p,t[8]=o*c,t[1]=f*p+S,t[5]=a*c,t[9]=d*p-g,t[2]=g*p-d,t[6]=l*c,t[10]=S*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,ld)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),qn.crossVectors(n,Jt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),qn.crossVectors(n,Jt)),qn.normalize(),xr.crossVectors(Jt,qn),s[0]=qn.x,s[4]=xr.x,s[8]=Jt.x,s[1]=qn.y,s[5]=xr.y,s[9]=Jt.y,s[2]=qn.z,s[6]=xr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],o=n[12],c=n[1],p=n[5],f=n[9],d=n[13],g=n[2],S=n[6],_=n[10],m=n[14],M=n[3],R=n[7],A=n[11],P=n[15],x=s[0],u=s[4],v=s[8],T=s[12],w=s[1],I=s[5],U=s[9],L=s[13],O=s[2],F=s[6],q=s[10],B=s[14],$=s[3],V=s[7],z=s[11],le=s[15];return r[0]=a*x+l*w+h*O+o*$,r[4]=a*u+l*I+h*F+o*V,r[8]=a*v+l*U+h*q+o*z,r[12]=a*T+l*L+h*B+o*le,r[1]=c*x+p*w+f*O+d*$,r[5]=c*u+p*I+f*F+d*V,r[9]=c*v+p*U+f*q+d*z,r[13]=c*T+p*L+f*B+d*le,r[2]=g*x+S*w+_*O+m*$,r[6]=g*u+S*I+_*F+m*V,r[10]=g*v+S*U+_*q+m*z,r[14]=g*T+S*L+_*B+m*le,r[3]=M*x+R*w+A*O+P*$,r[7]=M*u+R*I+A*F+P*V,r[11]=M*v+R*U+A*q+P*z,r[15]=M*T+R*L+A*B+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],o=e[13],c=e[2],p=e[6],f=e[10],d=e[14],g=e[3],S=e[7],_=e[11],m=e[15],M=h*d-o*f,R=l*d-o*p,A=l*f-h*p,P=a*d-o*c,x=a*f-h*c,u=a*p-l*c;return t*(S*M-_*R+m*A)-n*(g*M-_*P+m*x)+s*(g*R-S*P+m*u)-r*(g*A-S*x+_*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],o=e[6],c=e[10];return t*(a*c-l*o)-n*(r*c-l*h)+s*(r*o-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8],p=e[9],f=e[10],d=e[11],g=e[12],S=e[13],_=e[14],m=e[15],M=t*l-n*a,R=t*h-s*a,A=t*o-r*a,P=n*h-s*l,x=n*o-r*l,u=s*o-r*h,v=c*S-p*g,T=c*_-f*g,w=c*m-d*g,I=p*_-f*S,U=p*m-d*S,L=f*m-d*_,O=M*L-R*U+A*I+P*w-x*T+u*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return e[0]=(l*L-h*U+o*I)*F,e[1]=(s*U-n*L-r*I)*F,e[2]=(S*u-_*x+m*P)*F,e[3]=(f*x-p*u-d*P)*F,e[4]=(h*w-a*L-o*T)*F,e[5]=(t*L-s*w+r*T)*F,e[6]=(_*A-g*u-m*R)*F,e[7]=(c*u-f*A+d*R)*F,e[8]=(a*U-l*w+o*v)*F,e[9]=(n*w-t*U-r*v)*F,e[10]=(g*x-S*A+m*M)*F,e[11]=(p*A-c*x-d*M)*F,e[12]=(l*T-a*I-h*v)*F,e[13]=(t*I-n*T+s*v)*F,e[14]=(S*R-g*P-_*M)*F,e[15]=(c*P-p*R+f*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,o=r*a,c=r*l;return this.set(o*a+n,o*l-s*h,o*h+s*l,0,o*l+s*h,c*l+n,c*h-s*a,0,o*h-s*l,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,o=r+r,c=a+a,p=l+l,f=r*o,d=r*c,g=r*p,S=a*c,_=a*p,m=l*p,M=h*o,R=h*c,A=h*p,P=n.x,x=n.y,u=n.z;return s[0]=(1-(S+m))*P,s[1]=(d+A)*P,s[2]=(g-R)*P,s[3]=0,s[4]=(d-A)*x,s[5]=(1-(f+m))*x,s[6]=(_+M)*x,s[7]=0,s[8]=(g+R)*u,s[9]=(_-M)*u,s[10]=(1-(f+S))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ri.set(s[0],s[1],s[2]).length(),l=Ri.set(s[4],s[5],s[6]).length(),h=Ri.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let o=1/a,c=1/l,p=1/h;return cn.elements[0]*=o,cn.elements[1]*=o,cn.elements[2]*=o,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=p,cn.elements[9]*=p,cn.elements[10]*=p,t.setFromRotationMatrix(cn),n.x=a,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,a,l=sn,h=!1){let o=this.elements,c=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,S;if(h)g=r/(a-r),S=a*r/(a-r);else if(l===sn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===$i)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=p,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=S,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=sn,h=!1){let o=this.elements,c=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,S;if(h)g=1/(a-r),S=a/(a-r);else if(l===sn)g=-2/(a-r),S=-(a+r)/(a-r);else if(l===$i)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=p,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=g,o[14]=S,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ri=new W,cn=new ut,od=new W(0,0,0),ld=new W(1,1,1),qn=new W,xr=new W,Jt=new W,Rc=new ut,Cc=new Tn,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],o=s[5],c=s[9],p=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cd=0,Ic=new W,Ci=new Tn,Ln=new ut,vr=new W,bs=new W,hd=new W,ud=new Tn,Pc=new W(1,0,0),Lc=new W(0,1,0),Dc=new W(0,0,1),Nc={type:"added"},dd={type:"removed"},Ii={type:"childadded",child:null},No={type:"childremoved",child:null},Uo=!0,Fo=!0,It=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new pn,n=new Tn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new $e}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(bs,vr,this.up):Ln.lookAt(vr,bs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let o=0,c=h.length;o<c;o++){let p=h[o];r(e.shapes,p)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,o=this.material.length;h<o;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),o=a(e.textures),c=a(e.images),p=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),o.length>0&&(n.textures=o),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let h=[];for(let o in l){let c=l[o];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=e}};It.DEFAULT_UP=new W(0,1,0);var On=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},fd={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let S of e.hand.values()){let _=t.getJointPose(S,n),m=this._getHandJoint(o,S);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let c=o.joints["index-finger-tip"],p=o.joints["thumb-tip"],f=c.position.distanceTo(p.position),d=.02,g=.005;o.inputState.pinching&&f>d+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=d-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Oo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=id(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oo(a,r,e+1/3),this.g=Oo(a,r,e),this.b=Oo(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return st.workingToColorSpace(Ut.copy(this),e),Math.round(rt(Ut.r*255,0,255))*65536+Math.round(rt(Ut.g*255,0,255))*256+Math.round(rt(Ut.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,o,c=(l+a)/2;if(l===a)h=0,o=0;else{let p=a-l;switch(o=c<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return e.h=h,e.s=o,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=bt){st.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(ui),hn.s===0&&(hn.h=ui.h),ui.s===0&&(ui.h=hn.h);let n=Co(hn.h,ui.h,t),s=Co(hn.s,ui.s,t),r=Co(hn.l,ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new qe;qe.NAMES=Gh;var Ds=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new W,Dn=new W,ko=new W,Nn=new W,Pi=new W,Li=new W,Uc=new W,Bo=new W,zo=new W,Vo=new W,Go=new mt,Ho=new mt,Wo=new mt,es=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Dn.subVectors(n,t),ko.subVectors(e,t);let a=un.dot(un),l=un.dot(Dn),h=un.dot(ko),o=Dn.dot(Dn),c=Dn.dot(ko),p=a*o-l*l;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(o*h-l*c)*f,g=(a*c-l*h)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,Nn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Nn.x),h.addScaledVector(a,Nn.y),h.addScaledVector(l,Nn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Go.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Dn.subVectors(e,t),un.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),un.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Pi.subVectors(s,n),Li.subVectors(r,n),Bo.subVectors(e,n);let h=Pi.dot(Bo),o=Li.dot(Bo);if(h<=0&&o<=0)return t.copy(n);zo.subVectors(e,s);let c=Pi.dot(zo),p=Li.dot(zo);if(c>=0&&p<=c)return t.copy(s);let f=h*p-c*o;if(f<=0&&h>=0&&c<=0&&h-c>0)return a=h/(h-c),t.copy(n).addScaledVector(Pi,a);Vo.subVectors(e,r);let d=Pi.dot(Vo),g=Li.dot(Vo);if(g>=0&&d<=g)return t.copy(r);let S=d*o-h*g;if(S<=0&&o>=0&&g<=0)return l=o/(o-g),t.copy(n).addScaledVector(Li,l);let _=c*g-d*p;if(_<=0&&p-c>=0&&d-g>=0)return Uc.subVectors(r,s),l=(p-c)/(p-c+(d-g)),t.copy(s).addScaledVector(Uc,l);let m=1/(_+S+f);return a=S*m,l=f*m,t.copy(n).addScaledVector(Pi,a).addScaledVector(Li,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ys),yr.subVectors(this.max,ys),Di.subVectors(e.a,ys),Ni.subVectors(e.b,ys),Ui.subVectors(e.c,ys),!Xo(pd,Di,Ni,Ui,yr)))return!1;Yn.subVectors(Ni,Di),$n.subVectors(Ui,Ni),di.subVectors(Di,Ui);let t=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-di.z,di.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return Xo(t,Di,Ni,Ui,yr)?(Mr.crossVectors(Yn,$n),t=[Mr.x,Mr.y,Mr.z],Xo(t,Di,Ni,Ui,yr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new W,new W,new W,new W,new W,new W,new W,new W],dn=new W,br=new An,Di=new W,Ni=new W,Ui=new W,Yn=new W,$n=new W,di=new W,ys=new W,yr=new W,Mr=new W,fi=new W,pd=[1,0,0,0,1,0,0,0,1];function Xo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let l=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),h=e.dot(fi),o=t.dot(fi),c=n.dot(fi);if(Math.max(-Math.max(h,o,c),Math.min(h,o,c))>l)return!1}return!0}var Mt=new W,Sr=new Ye,md=0,Wt=class extends wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?uo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}};var Us=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new An,Ms=new W,qo=new W,Kn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(qo)),this.expandByPoint(Ms.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gd=0,nn=new ut,Yo=new It,Fi=new W,Kt=new An,Ss=new An,vn=new W,wr=new W,Tr=new W,Pt=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?Fs:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Yo.lookAt(e),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(wr.addVectors(this.boundingBox.min,Kt.min),Tr.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(wr),this.boundingBox.expandByPoint(Tr)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ss.setFromBufferAttribute(l),this.morphTargetsRelative?(wr.addVectors(Kt.min,Ss.min),Tr.addVectors(Kt.max,Ss.max),Kt.expandByPoint(wr),Kt.expandByPoint(Tr)):(Kt.expandByPoint(Ss.min),Kt.expandByPoint(Ss.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],h=this.morphTargetsRelative;for(let o=0,c=l.count;o<c;o++)vn.fromBufferAttribute(l,o),h&&(Fi.fromBufferAttribute(e,o),vn.add(Fi)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],o=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new W,h[T]=new W;let c=new W,p=new W,f=new W,d=new Ye,g=new Ye,S=new Ye,_=new W,m=new W;function M(T,w,I){o[T]=o[w]=o[I]=1,c.fromBufferAttribute(n,T),p.fromBufferAttribute(n,w),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),S.fromBufferAttribute(r,I),p.sub(c),f.sub(c),g.sub(d),S.sub(d);let U=1/(g.x*S.y-S.x*g.y);isFinite(U)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(U),m.copy(f).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(U),l[T].add(_),l[w].add(_),l[I].add(_),h[T].add(m),h[w].add(m),h[I].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let T=0,w=R.length;T<w;++T){let I=R[T],U=I.start,L=I.count;for(let O=U,F=Math.min(e.count,U+L);O<F;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new W,P=new W,x=new W,u=new W;function v(T){x.fromBufferAttribute(s,T),u.copy(x);let w=l[T];A.copy(w),A.sub(x.multiplyScalar(x.dot(w))).normalize(),A.lengthSq()===0&&(Math.abs(u.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(u,A).normalize()),P.crossVectors(u,w);let U=P.dot(h[T])<0?-1:1;a.setXYZW(T,A.x,A.y,A.z,U)}for(let T=0,w=n.count;T<w;++T)o[T]&&v(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,l=new W,h=new W,o=new W,c=new W,p=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),S=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,_),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,S),o.fromBufferAttribute(n,_),l.add(c),h.add(c),o.add(c),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(_,o.x,o.y,o.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(l,h){let o=l.array,c=l.itemSize,p=l.normalized,f=new o.constructor(h.length*c),d=0,g=0;for(let S=0,_=h.length;S<_;S++){l.isInterleavedBufferAttribute?d=h[S]*l.data.stride+l.offset:d=h[S]*c;for(let m=0;m<c;m++)f[g++]=o[d++]}return new Wt(f,c,p)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],o=e(h,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let h=[],o=r[l];for(let c=0,p=o.length;c<p;c++){let f=o[c],d=e(f,n);h.push(d)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let o in h)h[o]!==void 0&&(e[o]=h[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let o=n[h];e.data.attributes[h]=o.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let o=this.morphAttributes[h],c=[];for(let p=0,f=o.length;p<f;p++){let d=o[p];c.push(d.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let c=s[o];this.setAttribute(o,c.clone(t))}let r=e.morphAttributes;for(let o in r){let c=[],p=r[o];for(let f=0,d=p.length;f<d;f++)c.push(p[f].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,c=a.length;o<c;o++){let p=a[o];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gt=new W,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ls("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ls("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.data.array)}},$o=new W,xd=new W,vd=new $e,fn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$o.subVectors(n,t).cross(xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vd.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bd=0,mn=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=ls,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oi,ws=new W,ki=new W,Bi=new W,zi=new Ye,Ts=new Ye,Hh=new ut,Ar=new W,As=new W,Er=new W,Oc=new Ye,Zo=new Ye,kc=new Ye,ns=class extends It{constructor(e=new ts){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(t,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new Os(n,3,0,!1)),Oi.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Oi,this.material=e,this.center=new Ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),Hh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Bi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Rr(Ar.set(-.5,-.5,0),Bi,a,ki,s,r),Rr(As.set(.5,-.5,0),Bi,a,ki,s,r),Rr(Er.set(.5,.5,0),Bi,a,ki,s,r),Oc.set(0,0),Zo.set(1,0),kc.set(1,1);let l=e.ray.intersectTriangle(Ar,As,Er,!1,ws);if(l===null&&(Rr(As.set(-.5,.5,0),Bi,a,ki,s,r),Zo.set(0,1),l=e.ray.intersectTriangle(Ar,Er,As,!1,ws),l===null))return;let h=e.ray.origin.distanceTo(ws);h<e.near||h>e.far||t.push({distance:h,point:ws.clone(),uv:es.getInterpolation(ws,Ar,As,Er,Oc,Zo,kc,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Rr(i,e,t,n,s,r){zi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ts.x=r*zi.x-s*zi.y,Ts.y=s*zi.x+r*zi.y):Ts.copy(zi),i.copy(e),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(Hh)}var Fn=new W,Jo=new W,Cr=new W,Ir=new W,ks=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jo.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(Jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),l=Ir.dot(this.direction),h=-Ir.dot(Cr),o=Ir.lengthSq(),c=Math.abs(1-a*a),p,f,d,g;if(c>0)if(p=a*h-l,f=a*l-h,g=r*c,p>=0)if(f>=-g)if(f<=g){let S=1/c;p*=S,f*=S,d=p*(p+a*f+2*l)+f*(a*p+f+2*h)+o}else f=r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*h)+o;else f=-r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*h)+o;else f<=-g?(p=Math.max(0,-(-a*r+l)),f=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+f*(f+2*h)+o):f<=g?(p=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+o):(p=Math.max(0,-(a*r+l)),f=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+f*(f+2*h)+o);else f=a>0?-r:r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*h)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jo).addScaledVector(Cr,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h,o=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(e.min.z-f.z)*p,h=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,h=(e.min.z-f.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,h=l.x,o=l.y,c=l.z,p=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,S=t.y-a.y,_=t.z-a.z,m=n.x-a.x,M=n.y-a.y,R=n.z-a.z,A=Math.abs(h),P=Math.abs(o),x=Math.abs(c),u,v,T,w,I,U,L,O,F,q,B,$;if(A>=P&&A>=x?(T=h,U=p,F=g,$=m,h>=0?(u=o,v=c,w=f,I=d,L=S,O=_,q=M,B=R):(u=c,v=o,w=d,I=f,L=_,O=S,q=R,B=M)):P>=x?(T=o,U=f,F=S,$=M,o>=0?(u=c,v=h,w=d,I=p,L=_,O=g,q=R,B=m):(u=h,v=c,w=p,I=d,L=g,O=_,q=m,B=R)):(T=c,U=d,F=_,$=R,c>=0?(u=h,v=o,w=p,I=f,L=g,O=S,q=m,B=M):(u=o,v=h,w=f,I=p,L=S,O=g,q=M,B=m)),T===0)return null;let V=u/T,z=v/T,le=1/T,be=w-V*U,Le=I-z*U,Z=L-V*F,ce=O-z*F,pe=q-V*$,me=B-z*$,j=pe*ce-me*Z,Te=be*me-Le*pe,re=Z*Le-ce*be;if(s){if(j<0||Te<0||re<0)return null}else if((j<0||Te<0||re<0)&&(j>0||Te>0||re>0))return null;let te=j+Te+re;if(te===0)return null;let ue=le*(j*U+Te*F+re*$);return(te>0?ue<0:ue>0)?null:this.at(ue/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Qs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bc=new ut,pi=new ks,Pr=new Kn,zc=new W,Lr=new W,Dr=new W,Nr=new W,Vc=new W,Gc=new W,Hc=new W,Ur=new Ye,Fr=new Ye,Or=new Ye,Ko=new mt,kr=new mt,Wc=new W,Br=new W,St=class extends It{constructor(e=new Pt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(a&&h){kr.setScalar(0);for(let o=0,c=a.length;o<c;o++){let p=h[o];p!==0&&(Ko.fromBufferAttribute(a[o],t),l?kr.addScaledVector(Ko,p):kr.addScaledVector(Ko.sub(n),p))}n.add(kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(Pr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Pr,zc)===null||pi.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),pi.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,o=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let _=f[g],m=a[_.materialIndex],M=Math.max(_.start,d.start),R=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let A=M,P=R;A<P;A+=3){let x=l.getX(A),u=l.getX(A+1),v=l.getX(A+2);s=zr(this,m,e,n,o,c,p,x,u,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let _=g,m=S;_<m;_+=3){let M=l.getX(_),R=l.getX(_+1),A=l.getX(_+2);s=zr(this,a,e,n,o,c,p,M,R,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let _=f[g],m=a[_.materialIndex],M=Math.max(_.start,d.start),R=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let A=M,P=R;A<P;A+=3){let x=A,u=A+1,v=A+2;s=zr(this,m,e,n,o,c,p,x,u,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(h.count,d.start+d.count);for(let _=g,m=S;_<m;_+=3){let M=_,R=_+1,A=_+2;s=zr(this,a,e,n,o,c,p,M,R,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function yd(i,e,t,n,s,r,a,l){let h;if(e.side===qt?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===ni,l),h===null)return null;Br.copy(l),Br.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Br);return o<t.near||o>t.far?null:{distance:o,point:Br.clone(),object:i}}function zr(i,e,t,n,s,r,a,l,h,o){i.getVertexAttribute("position",l,Lr),i.getVertexAttribute("position",h,Dr),i.getVertexAttribute("position",o,Nr);let c=yd(i,e,t,n,Lr,Dr,Nr,Wc);if(c){let p=new W;es.getBarycoord(Wc,Lr,Dr,Nr,p),s&&(i.getVertexAttribute("uv",l,Ur),i.getVertexAttribute("uv",h,Fr),i.getVertexAttribute("uv",o,Or),c.uv=new Ye().addScaledVector(Ur,p.x).addScaledVector(Fr,p.y).addScaledVector(Or,p.z)),r&&(i.getVertexAttribute("uv1",l,Ur),i.getVertexAttribute("uv1",h,Fr),i.getVertexAttribute("uv1",o,Or),c.uv1=new Ye().addScaledVector(Ur,p.x).addScaledVector(Fr,p.y).addScaledVector(Or,p.z)),a&&(i.getVertexAttribute("normal",l,Vc),i.getVertexAttribute("normal",h,Gc),i.getVertexAttribute("normal",o,Hc),c.normal=new W().addScaledVector(Vc,p.x).addScaledVector(Gc,p.y).addScaledVector(Hc,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:l,b:h,c:o,normal:new W,materialIndex:0};es.getNormal(Lr,Dr,Nr,f.normal),c.face=f,c.barycoord=p}return c}var Bn=class extends Ft{constructor(e=null,t=1,n=1,s,r,a,l,h,o=ht,c=ht,p,f){super(null,a,l,h,o,c,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new ut,Xc=new ut,Vr=[],qc=new An,Md=new ut,Es=new St,Rs=new Kn,zs=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),qc.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Rs.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Xc.multiplyMatrices(n,Vi),Es.matrixWorld=Xc,Es.raycast(e,Vr);for(let a=0,l=Vr.length;a<l;a++){let h=Vr[a];h.instanceId=r,h.object=this,t.push(h)}Vr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,Ia,tn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mi=new Kn,Sd=new Ye(.5,.5),Gr=new W,jn=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],o=r[3],c=r[4],p=r[5],f=r[6],d=r[7],g=r[8],S=r[9],_=r[10],m=r[11],M=r[12],R=r[13],A=r[14],P=r[15];if(s[0].setComponents(o-a,d-c,m-g,P-M).normalize(),s[1].setComponents(o+a,d+c,m+g,P+M).normalize(),s[2].setComponents(o+l,d+p,m+S,P+R).normalize(),s[3].setComponents(o-l,d-p,m-S,P-R).normalize(),n)s[4].setComponents(h,f,_,A).normalize(),s[5].setComponents(o-h,d-f,m-_,P-A).normalize();else if(s[4].setComponents(o-h,d-f,m-_,P-A).normalize(),t===sn)s[5].setComponents(o+h,d+f,m+_,P+A).normalize();else if(t===$i)s[5].setComponents(h,f,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=Sd.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yc=new ut,ha=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new jn),n[s].setFromProjectionMatrix(Yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vs=class extends Ft{constructor(e=[],t=Gn,n,s,r,a,l,h,o,c){super(e,t,n,s,r,a,l,h,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},is=class extends Ft{constructor(e,t,n,s,r,a,l,h,o){super(e,t,n,s,r,a,l,h,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends Ft{constructor(e,t,n=_n,s,r,a,l=ht,h=ht,o,c=Sn,p=1){if(c!==Sn&&c!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,l,h,c,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gs=class extends zn{constructor(e,t=_n,n=Gn,s,r,a=ht,l=ht,h,o=Sn){let c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,l,h,o),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],o=[],c=[],p=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(p,2));function g(S,_,m,M,R,A,P,x,u,v,T){let w=A/u,I=P/v,U=A/2,L=P/2,O=x/2,F=u+1,q=v+1,B=0,$=0,V=new W;for(let z=0;z<q;z++){let le=z*I-L;for(let be=0;be<F;be++){let Le=be*w-U;V[S]=Le*M,V[_]=le*R,V[m]=O,o.push(V.x,V.y,V.z),V[S]=0,V[_]=0,V[m]=x>0?1:-1,c.push(V.x,V.y,V.z),p.push(be/u),p.push(1-z/v),B+=1}}for(let z=0;z<v;z++)for(let le=0;le<u;le++){let be=f+le+F*z,Le=f+le+F*(z+1),Z=f+(le+1)+F*(z+1),ce=f+(le+1)+F*z;h.push(be,Le,ce),h.push(Le,Z,ce),$+=6}l.addGroup(d,$,T),d+=$,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gi=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),o=l+1,c=h+1,p=e/l,f=t/h,d=[],g=[],S=[],_=[];for(let m=0;m<c;m++){let M=m*f-a;for(let R=0;R<o;R++){let A=R*p-r;g.push(A,-M,0),S.push(0,0,1),_.push(R/l),_.push(1-m/h)}}for(let m=0;m<h;m++)for(let M=0;M<l;M++){let R=M+o*m,A=M+o*(m+1),P=M+1+o*(m+1),x=M+1+o*m;d.push(R,A,x),d.push(A,P,x)}this.setIndex(d),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(S,3)),this.setAttribute("uv",new Rt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($c(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($c(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=wi(i[t]);for(let s in n)e[s]=n[s]}return e}function $c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Wh={clone:wi,merge:kt},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hs,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ss=class extends mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hs,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Qs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xi=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hs,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Qs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},da=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case tl:r=e,l=2*t-n;break;case nl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case tl:a=e,h=2*n-t;break;case nl:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let o=(n-t)*.5,c=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),S=g*g,_=S*g,m=-f*_+2*f*S-f*g,M=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*g+1,R=(-1-d)*_+(1.5+d)*S+.5*g,A=d*_-d*S;for(let P=0;P!==l;++P)r[P]=m*a[c+P]+M*a[o+P]+R*a[h+P]+A*a[p+P];return r}},ma=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=(n-t)/(s-t),p=1-c;for(let f=0;f!==l;++f)r[f]=a[o+f]*p+a[h+f]*c;return r}},_a=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends Qn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=this.inTangents,p=this.outTangents;if(!c||!p){let g=(n-t)/(s-t),S=1-g;for(let _=0;_!==l;++_)r[_]=a[o+_]*S+a[h+_]*g;return r}let f=l*2,d=e-1;for(let g=0;g!==l;++g){let S=a[o+g],_=a[h+g],m=d*f+g*2,M=p[m],R=p[m+1],A=e*f+g*2,P=c[A],x=c[A+1],u=Rd(n,t,M,P,s);r[g]=Xh(u,S,R,x,_)}return r}};function Xh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ed(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Xh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Ed(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Hr(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break;case Qo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Yr;case this.InterpolantFactoryMethodBezier:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Hr(this.settings)&&(Zc(this.settings.inTangents,e),Zc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Hr(this.settings)&&(Jc(this.settings.inTangents,e),Jc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){Ge("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){Ge("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(s!==void 0&&nd(s))for(let l=0,h=s.length;l!==h;++l){let o=s[l];if(isNaN(o)){Ge("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=e.length-1,a=1;for(let l=1;l<r;++l){let h=!1,o=e[l],c=e[l+1];if(o!==c&&(l!==1||o!==e[0]))if(s)h=!0;else{let p=l*n,f=p-n,d=p+n;for(let g=0;g!==n;++g){let S=t[p+g];if(S!==t[f+g]||S!==t[d+g]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let p=l*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,h=a*n,o=0;o!==n;++o)t[h+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Hr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=sa;var ei=class extends en{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Cs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var va=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="number";var ba=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),o=e*l;for(let c=o+l;o!==c;o+=4)Tn.slerpFlat(r,0,a,o-l,a,o,h);return r}},Ws=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends en{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Cs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ma=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,h,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,p){return o.push(c,p),this},this.removeHandler=function(c){let p=o.indexOf(c);return p!==-1&&o.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=o.length;p<f;p+=2){let d=o[p],g=o[p+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qh=new Ma,rs=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=new WeakMap,Sa=class extends rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Hi.get(a);p===void 0&&(p=[],Hi.set(a,p)),p.push({onLoad:t,onError:s})}return a}let l=Zi("img");function h(){c(),t&&t(this);let p=Hi.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onLoad&&d.onLoad(this)}Hi.delete(this),r.manager.itemEnd(e)}function o(p){c(),s&&s(p),Zr.remove(`image:${e}`);let f=Hi.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(p)}Hi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){l.removeEventListener("load",h,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Zr.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Xs=class extends rs{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,a=new Sa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},qs=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ys=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jo=new ut,jc=new W,Qc=new W,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Ot,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jc.setFromMatrixPosition(e.matrixWorld),t.position.copy(jc),Qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===$i||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wr=new W,Xr=new Tn,bn=new W,$s=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,Xr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wr,Xr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zn=new W,eh=new Ye,th=new Ye,Ht=class extends $s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/o,s*=a.width/h,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zs=class extends $s{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=c*this.view.offsetY,h=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},il=class extends wa{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new il}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=-90,Xi=1,as=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Wi,Xi,e,t);l.layers=this.layers,this.add(l);let h=new Ht(Wi,Xi,e,t);h.layers=this.layers,this.add(h);let o=new Ht(Wi,Xi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(let o of t)this.remove(o);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,o,c]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(p,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dl="\\[\\]\\.:\\/",Cd=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Id="[^"+Dl.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Ld=/(WCOD+)?/.source.replace("WCOD",Id),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Ud=new RegExp("^"+Pd+Ld+Dd+Nd+"$"),Fd=["material","materials","bones","map"],qr=["__proto__","constructor","prototype"],sl=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(e){let t=Ud.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(qr.includes(n)||qr.includes(t.objectIndex)||qr.includes(s)||qr.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===o){o=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=sl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);var nh=new ut,Ks=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return rl(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rl(e[s],this,n,t);return n.sort(ih),n}};function ih(i,e){return i.distance-e.distance}function rl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)rl(r[a],e,t,!0)}}var al=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ul(i,e,t,n){let s=Od(n);switch(t){case Tl:return i*e;case Ia:return i*e/s.components*s.byteLength;case Pa:return i*e/s.components*s.byteLength;case si:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Al:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ba:case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case ar:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case so:case ro:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case or:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case Ot:case yl:return{byteLength:1,components:1};case cs:case Ml:case gn:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case _n:case Ea:case tn:return{byteLength:4,components:1};case Sl:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bd(i){let e=new WeakMap;function t(h,o){let c=h.array,p=h.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,c,p),h.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:f}}function n(h,o,c){let p=o.array,f=o.updateRanges;if(i.bindBuffer(c,h),f.length===0)i.bufferSubData(c,0,p);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let S=f[d],_=f[g];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++d,f[d]=_)}f.length=d+1;for(let g=0,S=f.length;g<S;g++){let _=f[g];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(h,o){return h.start-o.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let o=e.get(h);o&&(i.deleteBuffer(o.buffer),e.delete(h))}function l(h,o){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=e.get(h);(!p||p.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let c=e.get(h);if(c===void 0)e.set(h,t(h,o));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,h,o),c.version=h.version}}return{get:r,remove:a,update:l}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ef=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Bf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Up=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$p=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:zd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:$d,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:ef,clipping_planes_fragment:tf,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:lf,color_vertex:cf,common:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:_f,colorspace_pars_fragment:gf,envmap_fragment:xf,envmap_common_pars_fragment:vf,envmap_pars_fragment:bf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Lf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:wf,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Rf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:If,lights_pars_begin:Pf,lights_toon_fragment:Df,lights_toon_pars_fragment:Nf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Of,lights_physical_pars_fragment:kf,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:Vf,lightprobes_pars_fragment:Gf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:qf,map_fragment:Yf,map_pars_fragment:$f,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Qf,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:_p,project_vertex:gp,dithering_fragment:xp,dithering_pars_fragment:vp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:wp,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:Ep,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:Ip,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Dp,transmission_fragment:Np,transmission_pars_fragment:Up,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:kp,worldpos_vertex:Bp,background_vert:zp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Hp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distance_vert:$p,distance_frag:Zp,equirect_vert:Jp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:_m,shadow_frag:gm,sprite_vert:xm,sprite_frag:vm},hr=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:bi});r.uniforms.tEquirect.value=t;let a=new St(s,r),l=t.minFilter;return t.minFilter===$t&&(t.minFilter=Xt),new as(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},mo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new as(1,10,null),this._boxMesh=new St(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gn||e.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _o(i,e,t){return new hr(i,{minFilter:$t,generateMipmaps:e,type:gn,colorSpace:Is,depthBuffer:t})}function ds(i,e,t){return new En({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:qt,blending:bi,depthTest:!1,depthWrite:!1})}function Yh(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $h(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bm=256,Zh=256,ym=512,kl=class{constructor(e){this._cubeMapGenerator=new mo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ho(6/r),16),bm),l=Math.min(2*a,Zh),h=2/l,o=2/a,c=Math.max(Math.sqrt(Math.max(r*r-o*o/3-h*h/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_o(a,!1,!1),n.texture.minFilter=Xt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mm());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(p.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*c/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gn||e.mapping===ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ho(s),Zh),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_o(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mm(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Pn={basic:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:kt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:kt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:kt([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:kt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:kt([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:kt([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:kt([we.common,we.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:kt([we.lights,we.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Pn.physical={uniforms:kt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var fo={r:0,b:0,g:0},Sm=new ut,mu=new $e;mu.set(-1,0,0,0,1,0,0,0,1);function wm(i,e,t,n,s,r){let a=new qe(0),l=s===!0?0:1,h,o,c=null,p=0,f=null,d=new WeakMap,g=null;function S(P){let x=P.isScene===!0?P.background:null;if(x&&x.isTexture){let u=x.mapping;(u===Gn||u===ii||u===er||u===tr)&&P.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=_(P):x=e.get(x)}return x}function _(P){let x=P.background,u=d.get(P);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},d.set(P,u));let v=P.backgroundBlurriness;if(u.texture!==x||u.version!==x.pmremVersion||u.blurriness!==v){let T=x.image;if(!(T&&(x.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new kl(i)),u.renderTarget=g.fromTexture(x,v,u.renderTarget),u.texture!==x&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),x.addEventListener("dispose",u.onTextureDispose),u.texture=x),u.version=x.pmremVersion,u.blurriness=v}return u.renderTarget.texture}function m(P){let x=!1,u=S(P);u===null?R(a,l):u&&u.isColor&&(R(u,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(P,x){let u=S(x);u&&u.isCubeTexture?(o===void 0&&(o=new St(new Vn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:wi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(v,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=u,o.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(x.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(mu),o.material.toneMapped=st.getTransfer(u.colorSpace)!==ct,(c!==u||p!==u.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,c=u,p=u.version,f=i.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null)):u&&u.isTexture&&(h===void 0&&(h=new St(new gi(2,2),new En({name:"BackgroundMaterial",uniforms:wi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=u,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=st.getTransfer(u.colorSpace)!==ct,u.matrixAutoUpdate===!0&&u.updateMatrix(),h.material.uniforms.uvTransform.value.copy(u.matrix),(c!==u||p!==u.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=u,p=u.version,f=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function R(P,x){P.getRGB(fo,Ll(i)),t.buffers.color.setClear(fo.r,fo.g,fo.b,x,r)}function A(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,x=1){a.set(P),l=x,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,R(a,l)},render:m,addToRenderList:M,dispose:A}}function Tm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(I,U,L,O,F){let q=!1,B=p(I,O,L,U);r!==B&&(r=B,o(r.object)),q=d(I,O,L,F),q&&g(I,O,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,A(I,U,L,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function h(){return i.createVertexArray()}function o(I){return i.bindVertexArray(I)}function c(I){return i.deleteVertexArray(I)}function p(I,U,L,O){let F=O.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let B=I.isInstancedMesh===!0?I.id:0,$=q[B];$===void 0&&($={},q[B]=$);let V=$[L.id];V===void 0&&(V={},$[L.id]=V);let z=V[F];return z===void 0&&(z=f(h()),V[F]=z),z}function f(I){let U=[],L=[],O=[];for(let F=0;F<t;F++)U[F]=0,L[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function d(I,U,L,O){let F=r.attributes,q=U.attributes,B=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let le=F[V],be=q[V];if(be===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(be=I.instanceColor)),le===void 0||le.attribute!==be||be&&le.data!==be.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(I,U,L,O){let F={},q=U.attributes,B=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let le=q[V];le===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(le=I.instanceColor));let be={};be.attribute=le,le&&le.data&&(be.data=le.data),F[V]=be,B++}r.attributes=F,r.attributesNum=B,r.index=O}function S(){let I=r.newAttributes;for(let U=0,L=I.length;U<L;U++)I[U]=0}function _(I){m(I,0)}function m(I,U){let L=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;L[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),F[I]!==U&&(i.vertexAttribDivisor(I,U),F[I]=U)}function M(){let I=r.newAttributes,U=r.enabledAttributes;for(let L=0,O=U.length;L<O;L++)U[L]!==I[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function R(I,U,L,O,F,q,B){B===!0?i.vertexAttribIPointer(I,U,L,F,q):i.vertexAttribPointer(I,U,L,O,F,q)}function A(I,U,L,O){S();let F=O.attributes,q=L.getAttributes(),B=U.defaultAttributeValues;for(let $ in q){let V=q[$];if(V.location>=0){let z=F[$];if(z===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let le=z.normalized,be=z.itemSize,Le=e.get(z);if(Le===void 0)continue;let Z=Le.buffer,ce=Le.type,pe=Le.bytesPerElement,me=ce===i.INT||ce===i.UNSIGNED_INT||z.gpuType===Ea;if(z.isInterleavedBufferAttribute){let j=z.data,Te=j.isInterleavedBuffer===!0?j.stride:j.itemSize,re=z.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)m(V.location+te,j.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<V.locationSize;te++)_(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let te=0;te<V.locationSize;te++)R(V.location+te,be/V.locationSize,ce,le,Te*pe,(re+be/V.locationSize*te)*pe,me)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)m(V.location+j,z.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<V.locationSize;j++)_(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let j=0;j<V.locationSize;j++)R(V.location+j,be/V.locationSize,ce,le,be*pe,be/V.locationSize*j*pe,me)}}else if(B!==void 0){let le=B[$];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}M()}function P(){T();for(let I in n){let U=n[I];for(let L in U){let O=U[L];for(let F in O){let q=O[F];for(let B in q)c(q[B].object),delete q[B];delete O[F]}}delete n[I]}}function x(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let L in U){let O=U[L];for(let F in O){let q=O[F];for(let B in q)c(q[B].object),delete q[B];delete O[F]}}delete n[I.id]}function u(I){for(let U in n){let L=n[U];for(let O in L){let F=L[O];if(F[I.id]===void 0)continue;let q=F[I.id];for(let B in q)c(q[B].object),delete q[B];delete F[I.id]}}}function v(I){for(let U in n){let L=n[U],O=I.isInstancedMesh===!0?I.id:0,F=L[O];if(F!==void 0){for(let q in F){let B=F[q];for(let $ in B)c(B[$].object),delete B[$];delete F[q]}delete L[O],Object.keys(L).length===0&&delete n[U]}}}function T(){w(),a=!0,r!==s&&(r=s,o(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:_,disableUnusedAttributes:M}}function Am(i,e,t){let n;function s(h){n=h}function r(h,o){i.drawArrays(n,h,o),t.update(o,n,1)}function a(h,o,c){c!==0&&(i.drawArraysInstanced(n,h,o,c),t.update(o,n,c))}function l(h,o,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,o,0,c);let f=0;for(let d=0;d<c;d++)f+=o[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Yt&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){let v=u===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Ot&&u!==tn&&!v&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",c=h(o);c!==o&&(Xe("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:A,maxSamples:P,samples:x}}function Rm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,l=new $e,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=c(p,f,0)},this.setState=function(p,f,d){let g=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!_)r?c(null):o();else{let M=r?0:n,R=M*4,A=m.clippingState||null;h.value=A,A=c(g,f,R,d);for(let P=0;P!==R;++P)A[P]=t[P];m.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function o(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(p,f,d,g){let S=p!==null?p.length:0,_=null;if(S!==0){if(_=h.value,g!==!0||_===null){let m=d+S*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(_===null||_.length<m)&&(_=new Float32Array(m));for(let R=0,A=d;R!==S;++R,A+=4)a.copy(p[R]).applyMatrix4(M,l),a.normal.toArray(_,A),_[A+3]=a.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}var Jh=256,Cm=3,Im=20,_u=256,gu=16,Pm=3,Lm=new W,Dm=new qe,go=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Lm}=r,h=this._renderer;this._setSize(a);let o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,f=h.autoClearColor,d=h.autoClearDepth,g=h.autoClearStencil,S=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(e.background=h.getClearColor(Dm));let _=new as(n,s,c);return _.position.copy(l),_.update(h,e),h.autoClear=p,h.autoClearColor=f,h.autoClearDepth=d,h.autoClearStencil=g,e.background=S,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jh,ho(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===ii?this._setSize(e.image.length===0?Jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_o(e,!1,!1),n=Math.log2(e)-Cm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_o(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Um());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gu);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Pm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(_u*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Nm(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Um(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fm(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Im}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Om(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===er||d===tr)if(e.has(f)){let g=e.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new hr(g.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",o),l(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===er||d===tr,S=d===Gn||d===ii;if(g||S){let _=t.get(f),m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new go(i)),_=g?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let M=f.image;return g&&M&&M.height>0||S&&M&&h(M)?(n===null&&(n=new go(i)),_=g?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function l(f,d){return d===er?f.mapping=Gn:d===tr&&(f.mapping=ii),f}function h(f){let d=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&d++;return d===g}function o(f){let d=f.target;d.removeEventListener("dispose",o);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function c(g){let S=g.attributes;for(let _ in S)e.update(S[_],i.ARRAY_BUFFER)}function p(g){let S=g.index,_=g.attributes.position,m=0;if(_===void 0)return;let M=S!==null?S.count:_.count-1,R=_.count>=65535?Fs:Us,A=new R(Math.ceil(M/3)*6,1),P=A.array;if(S!==null){let u=S.array;m=S.version;for(let v=0,T=0;v<M;v+=3){let w=u[v+0],I=u[v+1],U=u[v+2];P[T++]=w,P[T++]=I,P[T++]=I,P[T++]=U,P[T++]=U,P[T++]=w}}else{m=_.version;for(let u=0,v=0;u<M;u+=3){let T=u+0,w=u+1,I=u+2;P[v++]=T,P[v++]=w,P[v++]=w,P[v++]=I,P[v++]=I,P[v++]=T}}A.version=m;let x=r.get(g);x&&e.remove(x),r.set(g,A)}function f(g){let S=r.get(g);if(S){let _=g.index;_!==null&&S.version<_.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&h(S)}}return{get:o,update:c,getWireframeAttribute:f,dispose:d}}function zm(i,e,t){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function o(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*a,d),t.update(f,n,d))}function c(p,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let S=0;for(let _=0;_<d;_++)S+=f[_];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=o,this.renderMultiDraw=c}function Vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new mt;function r(a,l,h){let o=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=c!==void 0?c.length:0,f=n.get(l);if(f===void 0||f.count!==p){let T=function(){u.dispose(),n.delete(l),l.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),S===!0&&(R=3);let A=l.attributes.position.count*R,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let x=new Float32Array(A*P*4*p),u=new _i(x,A,P,p);u.type=tn,u.needsUpdate=!0;let v=R*4;for(let w=0;w<p;w++){let I=_[w],U=m[w],L=M[w],O=A*P*4*w;for(let F=0;F<I.count;F++){let q=F*v;d===!0&&(s.fromBufferAttribute(I,F),x[O+q+0]=s.x,x[O+q+1]=s.y,x[O+q+2]=s.z,x[O+q+3]=0),g===!0&&(s.fromBufferAttribute(U,F),x[O+q+4]=s.x,x[O+q+5]=s.y,x[O+q+6]=s.z,x[O+q+7]=0),S===!0&&(s.fromBufferAttribute(L,F),x[O+q+8]=s.x,x[O+q+9]=s.y,x[O+q+10]=s.z,x[O+q+11]=L.itemSize===4?s.w:1)}}f={count:p,texture:u,size:new Ye(A,P)},n.set(l,f),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let S=0;S<o.length;S++)d+=o[S];let g=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",o)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hm(i,e,t,n,s){let r=new WeakMap;function a(o){let c=s.render.frame,p=o.geometry,f=e.get(o,p);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",h)===!1&&o.addEventListener("dispose",h),r.get(o)!==c&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,c))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function l(){r=new WeakMap}function h(o){let c=o.target;c.removeEventListener("dispose",h),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var Wm={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function Xm(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,o=null,c=new Pt;c.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let p=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new St(c,p),d=new Zs(-1,1,1,-1,0,1),g=null,S=null,_=!1,m,M=null,R=[],A=!1,P=performance.now();this.setSize=function(x,u){a.setSize(x,u),l!==null&&l.setSize(x,u),h!==null&&h.setSize(x,u);for(let v=0;v<R.length;v++){let T=R[v];T.setSize&&T.setSize(x,u)}},this.setEffects=function(x){R=x,A=R.length>0&&R[0].isRenderPass===!0;let u=a.width,v=a.height;R.length>0&&l===null&&(l=new jt(u,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}),h=new jt(u,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(w=>w.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&o===null&&(o=new zn(u,v),r===!0&&(o.format=Cn,o.type=Mi)),a.dispose(),a.depthTexture=T?o:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let w=0;w<R.length;w++){let I=R[w];I.setSize&&I.setSize(u,v),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(x,u){if(_||x.toneMapping===Rn&&R.length===0)return!1;if(M=u,u!==null){let v=u.width,T=u.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return A===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=Rn,!0},this.hasRenderPass=function(){return A},this.end=function(x){x.toneMapping=m,_=!0;let u=performance.now(),v=(u-P)/1e3;P=u;let T=a,w=l;for(let I=0;I<R.length;I++){let U=R[I];U.enabled!==!1&&(U.render(x,w,T,v),U.needsSwap!==!1&&(T=w,w=w===l?h:l))}if(g!==x.outputColorSpace||S!==x.toneMapping){g=x.outputColorSpace,S=x.toneMapping,p.defines={},st.getTransfer(g)===ct&&(p.defines.SRGB_TRANSFER="");let I=Wm[S];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=T.texture,x.setRenderTarget(M),x.render(f,d),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),o!==null&&o.dispose(),c.dispose(),p.dispose()}}var xu=new Ft,vu=new zn(1,1),bu=new Gs(1),yu=new _i,Mu=new la,Su=new Vs,Kh=[],jh=[],Qh=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vo(i,e){let t=jh[e];t===void 0&&(t=new Int32Array(e),jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),At(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),At(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),At(t,n)}}function Qm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function bo(i){return i.version===0&&(i.compareFunction=Cl,i.needsUpdate=!0),i}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bo(vu):r=xu,t.setTexture2D(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mu,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bo(bu):r=Su,t.setTextureCube(e||r,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function u_(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return $m;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(i,e){i.uniform1fv(this.addr,e)}function f_(i,e){let t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){let t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g_(i,e){let t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){let t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function w_(i,e){i.uniform2uiv(this.addr,e)}function T_(i,e){i.uniform3uiv(this.addr,e)}function A_(i,e){i.uniform4uiv(this.addr,e)}function E_(i,e,t){let n=this.cache,s=e.length,r=vo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bo(vu):a=xu;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function R_(i,e,t){let n=this.cache,s=e.length,r=vo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mu,r[a])}function C_(i,e,t){let n=this.cache,s=e.length,r=vo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bo(bu):a=Su;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function I_(i,e,t){let n=this.cache,s=e.length,r=vo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yu,r[a])}function P_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return __;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}var Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},Vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function nu(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),a=Fl.lastIndex,l=r[1],h=r[2]==="]",o=r[3];if(h&&(l=l|0),o===void 0||o==="["&&a+2===s){nu(t,o===void 0?new Bl(l,i,e):new zl(l,i,e));break}else{let p=t.map[l];p===void 0&&(p=new Vl(l),nu(t,p)),t=p}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);L_(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function iu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D_=37297,N_=0;function U_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var su=new $e;function F_(i){st._getMatrix(su,st.workingColorSpace,i);let e=`mat3( ${su.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ru(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),l)}else return r}function O_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k_={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[gl]:"AgX",[xl]:"Neutral",[_l]:"Custom"};function B_(i,e){let t=k_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var po=new W;function z_(){st.getLuminanceCoefficients(po);let i=po.x.toFixed(4),e=po.y.toFixed(4),t=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function G_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function cr(i){return i!==""}function au(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(W_,X_)}function X_(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gl(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(q_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $_={[vi]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return $_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[ii]:"ENVMAP_MODE_REFRACTION"};function K_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j_={[Qs]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function Q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j_[i.combine]||"ENVMAP_BLENDING_NONE"}function eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,h=Z_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=K_(t),p=Q_(t),f=V_(t),d=G_(r),g=s.createProgram(),S,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(cr).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(cr).join(`
`),_.length>0&&(_+=`
`)):(S=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),_=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Gl(a),a=au(a,t),a=ou(a,t),l=Gl(l),l=au(l,t),l=ou(l,t),a=lu(a),l=lu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=m+S+a,R=m+_+l,A=iu(s,s.VERTEX_SHADER,M),P=iu(s,s.FRAGMENT_SHADER,R);s.attachShader(g,A),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function x(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(P)||"",O=I.trim(),F=U.trim(),q=L.trim(),B=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,P);else{let V=ru(s,A,"vertex"),z=ru(s,P,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+V+`
`+z)}else O!==""?Xe("WebGLProgram: Program Info Log:",O):(F===""||q==="")&&($=!1);$&&(w.diagnostics={runnable:B,programLog:O,vertexShader:{log:F,prefix:S},fragmentShader:{log:q,prefix:_}})}s.deleteShader(A),s.deleteShader(P),u=new us(s,g),v=H_(s,g)}let u;this.getUniforms=function(){return u===void 0&&x(this),u};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,D_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=P,this}var tg=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}};function ng(i){return i===si||i===ar||i===or}function ig(i,e,t,n,s,r){let a=new ji,l=new Hl,h=new Set,o=[],c=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(u){return h.add(u),u===0?"uv":`uv${u}`}function g(u,v,T,w,I,U){let L=w.fog,O=I.geometry,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?w.environment:null,q=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,B=e.get(u.envMap||F,q),$=f[u.type],V=n.precision;u.precision!==null&&(V=n.getMaxPrecision(u.precision),V!==u.precision&&Xe("WebGLProgram.getParameters:",u.precision,"not supported, using",V,"instead."));let z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=z!==void 0?z.length:0,be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let Le,Z,ce,pe;if($){let Se=Pn[$];Le=Se.vertexShader,Z=Se.fragmentShader}else{Le=u.vertexShader,Z=u.fragmentShader;let Se=l.getVertexShaderStage(u),et=l.getFragmentShaderStage(u);l.update(u,Se,et),ce=Se.id,pe=et.id}let me=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),Te=I.isInstancedMesh===!0,re=I.isBatchedMesh===!0,te=!!u.map,ue=!!u.matcap,ye=!!B,Ie=ye&&B.isPMREMTexture===!0,ze=!!u.aoMap,ke=!!u.lightMap,dt=!!u.bumpMap&&u.wireframe===!1,Ke=!!u.normalMap,je=!!u.displacementMap,Fe=!!u.emissiveMap,Ze=!!u.metalnessMap,at=!!u.roughnessMap,Je=u.anisotropy>0,C=u.clearcoat>0,Re=u.diffuseRoughness>0,de=u.dispersion>0,ve=u.retroreflectivity>0,H=u.iridescence>0,Ve=u.sheen>0,Ae=u.transmission>0,Ce=Je&&!!u.anisotropyMap,E=C&&!!u.clearcoatMap,b=C&&!!u.clearcoatNormalMap,k=C&&!!u.clearcoatRoughnessMap,ne=Re&&!!u.diffuseRoughnessMap,ee=H&&!!u.iridescenceMap,ae=H&&!!u.iridescenceThicknessMap,ie=Ve&&!!u.sheenColorMap,J=Ve&&!!u.sheenRoughnessMap,K=!!u.specularMap,fe=!!u.specularColorMap,Pe=!!u.specularIntensityMap,D=Ae&&!!u.transmissionMap,Q=Ae&&!!u.thicknessMap,se=!!u.gradientMap,he=!!u.alphaMap,xe=u.alphaTest>0,Me=!!u.alphaHash,He=!!u.extensions,oe=Rn;u.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Qe=Ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Oe={shaderID:$,shaderType:u.type,shaderName:u.name,vertexShader:Le,fragmentShader:Z,defines:u.defines,customVertexShaderID:ce,customFragmentShaderID:pe,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:V,batching:re,batchingColor:re&&I._colorsTexture!==null,instancing:Te,instancingColor:Te&&I.instanceColor!==null,instancingMorph:Te&&I.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:te,matcap:ue,envMap:ye,envMapMode:ye&&B.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Qe.length-1:null,envMapSize:Ie?Qe[0].width:null,aoMap:ze,lightMap:ke,bumpMap:dt,normalMap:Ke,displacementMap:je,emissiveMap:Fe,normalMapObjectSpace:Ke&&u.normalMapType===Ch,normalMapTangentSpace:Ke&&u.normalMapType===hs,packedNormalMap:Ke&&u.normalMapType===hs&&ng(u.normalMap.format),metalnessMap:Ze,roughnessMap:at,anisotropy:Je,anisotropyMap:Ce,clearcoat:C,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Re,diffuseRoughnessMap:ne,dispersion:de,retroreflection:ve,iridescence:H,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:Ve,sheenColorMap:ie,sheenRoughnessMap:J,specularMap:K,specularColorMap:fe,specularIntensityMap:Pe,transmission:Ae,transmissionMap:D,thicknessMap:Q,gradientMap:se,opaque:u.transparent===!1&&u.blending===ls&&u.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:Me,combine:u.combine,mapUv:te&&d(u.map.channel),aoMapUv:ze&&d(u.aoMap.channel),lightMapUv:ke&&d(u.lightMap.channel),bumpMapUv:dt&&d(u.bumpMap.channel),normalMapUv:Ke&&d(u.normalMap.channel),displacementMapUv:je&&d(u.displacementMap.channel),emissiveMapUv:Fe&&d(u.emissiveMap.channel),metalnessMapUv:Ze&&d(u.metalnessMap.channel),roughnessMapUv:at&&d(u.roughnessMap.channel),anisotropyMapUv:Ce&&d(u.anisotropyMap.channel),clearcoatMapUv:E&&d(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(u.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(u.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(u.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(u.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(u.sheenRoughnessMap.channel),specularMapUv:K&&d(u.specularMap.channel),specularColorMapUv:fe&&d(u.specularColorMap.channel),specularIntensityMapUv:Pe&&d(u.specularIntensityMap.channel),transmissionMapUv:D&&d(u.transmissionMap.channel),thicknessMapUv:Q&&d(u.thicknessMap.channel),alphaMapUv:he&&d(u.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ke||Je),vertexNormals:!!O.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(te||he),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||O.attributes.normal===void 0&&Ke===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:te&&u.map.isVideoTexture===!0&&st.getTransfer(u.map.colorSpace)===ct,decodeVideoTextureEmissive:Fe&&u.emissiveMap.isVideoTexture===!0&&st.getTransfer(u.emissiveMap.colorSpace)===ct,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===an,flipSided:u.side===qt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:He&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&u.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Oe.vertexUv1s=h.has(1),Oe.vertexUv2s=h.has(2),Oe.vertexUv3s=h.has(3),h.clear(),Oe}function S(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let T in u.defines)v.push(T),v.push(u.defines[T]);return u.isRawShaderMaterial===!1&&(_(v,u),m(v,u)),v.push(u.customProgramCacheKey),v.join()}function _(u,v){u.push(v.precision),u.push(v.outputColorSpace),u.push(v.envMapMode),u.push(v.envMapPMREM),u.push(v.envMapMaxLod),u.push(v.envMapSize),u.push(v.mapUv),u.push(v.alphaMapUv),u.push(v.lightMapUv),u.push(v.aoMapUv),u.push(v.bumpMapUv),u.push(v.normalMapUv),u.push(v.displacementMapUv),u.push(v.emissiveMapUv),u.push(v.metalnessMapUv),u.push(v.roughnessMapUv),u.push(v.anisotropyMapUv),u.push(v.clearcoatMapUv),u.push(v.clearcoatNormalMapUv),u.push(v.clearcoatRoughnessMapUv),u.push(v.diffuseRoughnessMapUv),u.push(v.iridescenceMapUv),u.push(v.iridescenceThicknessMapUv),u.push(v.sheenColorMapUv),u.push(v.sheenRoughnessMapUv),u.push(v.specularMapUv),u.push(v.specularColorMapUv),u.push(v.specularIntensityMapUv),u.push(v.transmissionMapUv),u.push(v.thicknessMapUv),u.push(v.combine),u.push(v.fogExp2),u.push(v.sizeAttenuation),u.push(v.morphTargetsCount),u.push(v.numSunLights),u.push(v.numDirLights),u.push(v.numPointLights),u.push(v.numSpotLights),u.push(v.numSpotLightMaps),u.push(v.numHemiLights),u.push(v.numRectAreaLights),u.push(v.numSunLightShadows),u.push(v.numDirLightShadows),u.push(v.numPointLightShadows),u.push(v.numSpotLightShadows),u.push(v.numSpotLightShadowsWithMaps),u.push(v.numLightProbeGrids),u.push(v.shadowMapType),u.push(v.toneMapping),u.push(v.numClippingPlanes),u.push(v.numClipIntersection),u.push(v.depthPacking)}function m(u,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function M(u){let v=f[u.type],T;if(v){let w=Pn[v];T=Wh.clone(w.uniforms)}else T=u.uniforms;return T}function R(u,v){let T=c.get(v);return T!==void 0?++T.usedTimes:(T=new eg(i,v,u,s),o.push(T),c.set(v,T)),T}function A(u){if(--u.usedTimes===0){let v=o.indexOf(u);o[v]=o[o.length-1],o.pop(),c.delete(u.cacheKey),u.destroy()}}function P(u){l.remove(u)}function x(){l.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:o,dispose:x}}function sg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,S,_,m){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:_,group:m},i[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=_,M.group=m),e++,M}function h(f,d,g,S,_,m,M){M.reversedDepth===!0&&(_=-_);let R=l(f,d,g,S,_,m);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):t.push(R)}function o(f,d,g,S,_,m){let M=l(f,d,g,S,_,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function c(f,d){t.length>1&&t.sort(f||rg),n.length>1&&n.sort(d||hu),s.length>1&&s.sort(d||hu)}function p(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:o,finish:p,sort:c}}function ag(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new uu,i.set(n,[a])):s>=r.length?(a=new uu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new qe};break;case"SpotLight":t={position:new W,direction:new W,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cg=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new og,t=lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ut,a=new ut;function l(o){let c=0,p=0,f=0,d=0,g=0,S=0,_=0,m=0,M=0,R=0,A=0,P=0,x=0,u=0,v=0,T=0;o.sort(hg);for(let I=0,U=o.length;I<U;I++){let L=o[I],O=L.color,F=L.intensity,q=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===si?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=O.r*F,p+=O.g*F,f+=O.b*F;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=B;let le=V.getViewportCount();for(let be=0;be<le;be++)n.sunShadowMatrix[S+be]=V.getMatrix(be),n.sunShadowCascade[S+be]=V._cascadeData[be];S+=le,g++}n.sun[d]=$,d++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[_]=z,n.directionalShadowMap[_]=B,n.directionalShadowMatrix[_]=L.shadow.matrix,P++}n.directional[_]=$,_++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(O).multiplyScalar(F),$.distance=q,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[M]=$;let V=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,V.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[M]=V.matrix,L.castShadow){let z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=B,u++}M++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(O).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=$,R++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let V=L.shadow,z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=$,m++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(F),$.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[A]=$,A++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==_||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==R||w.hemiLength!==A||w.numSunShadows!==g||w.numDirectionalShadows!==P||w.numPointShadows!==x||w.numSpotShadows!==u||w.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=_,n.spot.length=M,n.rectArea.length=R,n.point.length=m,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,w.sunLength=d,w.directionalLength=_,w.pointLength=m,w.spotLength=M,w.rectAreaLength=R,w.hemiLength=A,w.numSunShadows=g,w.numDirectionalShadows=P,w.numPointShadows=x,w.numSpotShadows=u,w.numSpotMaps=v,n.version=cg++)}function h(o,c){let p=0,f=0,d=0,g=0,S=0,_=0,m=c.matrixWorldInverse;for(let M=0,R=o.length;M<R;M++){let A=o[M];if(A.isSunLight){let P=n.sun[p];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(m),p++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),f++}else if(A.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let P=n.rectArea[S];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let P=n.hemi[_];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(m),_++}}}return{setup:l,setupView:h,state:n}}function du(i){let e=new ug(i),t=[],n=[],s=[];function r(p){c.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function l(p){n.push(p)}function h(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function o(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:o,pushLight:a,pushShadow:l}}function dg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new du(i),e.set(s,[l])):r>=a.length?(l=new du(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],_g=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],fu=new ut,lr=new W,Ol=new W;function gg(i,e,t){let n=new jn,s=new Ye,r=new Ye,a=new mt,l=new da,h=new fa,o={},c=t.maxTextureSize,p={[ni]:qt,[qt]:ni,[an]:an},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new St(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let m=this.type;this.render=function(x,u,v){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||x.length===0)return;this.type===ah&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=m!==this.type;L&&u.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=x.length;O<F;O++){let q=x[O],B=q.shadow;if(B===void 0){Xe("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===os){if(q.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new jt(s.x,s.y,{format:si,type:gn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new zn(s.x,s.y,tn),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=Sn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ht,B.map.depthTexture.magFilter=ht}else q.isPointLight?(B.map=new hr(s.x),B.map.depthTexture=new Gs(s.x,_n)):(B.map=new jt(s.x,s.y),B.map.depthTexture=new zn(s.x,s.y,_n)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=Sn,this.type===vi?(B.map.depthTexture.compareFunction=V?Rl:El,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ht,B.map.depthTexture.magFilter=ht);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,v);let le=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let be=0;be<z;be++){let Le=B.getCamera(be);if(q.isPointLight){let Z=B.camera,ce=B.matrix,pe=q.distance||Z.far;pe!==Z.far&&(Z.far=pe,Z.updateProjectionMatrix()),lr.setFromMatrixPosition(q.matrixWorld),Z.position.copy(lr),Ol.copy(Z.position),Ol.add(mg[be]),Z.up.copy(_g[be]),Z.lookAt(Ol),Z.updateMatrixWorld(),ce.makeTranslation(-lr.x,-lr.y,-lr.z),fu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,be),i.clear();else{be===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(be);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=B.getFrustum(be),A(u,v,Le,q,le,this.type)}B.isPointLightShadow!==!0&&this.type===os&&M(B,v),B.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(T,w,I)};function M(x,u){let v=e.update(S);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new jt(s.x,s.y,{format:si,type:gn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),f.uniforms.shadow_pass.value=x.map.depthTexture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(u,null,v,f,S,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(u,null,v,d,S,null)}function R(x,u,v,T){let w=null,I=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(I!==void 0)w=I;else if(w=v.isPointLight===!0?h:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let U=w.uuid,L=u.uuid,O=o[U];O===void 0&&(O={},o[U]=O);let F=O[L];F===void 0&&(F=w.clone(),O[L]=F,u.addEventListener("dispose",P)),w=F}if(w.visible=u.visible,w.wireframe=u.wireframe,T===os?w.side=u.shadowSide!==null?u.shadowSide:u.side:w.side=u.shadowSide!==null?u.shadowSide:p[u.side],w.alphaMap=u.alphaMap,w.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,w.map=u.map,w.clipShadows=u.clipShadows,w.clippingPlanes=u.clippingPlanes,w.clipIntersection=u.clipIntersection,w.displacementMap=u.displacementMap,w.displacementScale=u.displacementScale,w.displacementBias=u.displacementBias,w.wireframeLinewidth=u.wireframeLinewidth,w.linewidth=u.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=v}return w}function A(x,u,v,T,w,I){if(x.visible===!1)return;if(x.layers.test(w)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&I===os)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let O=e.update(x),F=x.material;if(Array.isArray(F)){let q=O.groups;for(let B=0,$=q.length;B<$;B++){let V=q[B],z=F[V.materialIndex];if(z&&z.visible){let le=R(x,z,T,I);x.onBeforeShadow(i,x,u,v,O,le,V),i.renderBufferDirect(v,null,O,le,x,V),x.onAfterShadow(i,x,u,v,O,le,V)}}}else if(F.visible){let q=R(x,F,T,I);x.onBeforeShadow(i,x,u,v,O,q,null),i.renderBufferDirect(v,null,O,q,x,null),x.onAfterShadow(i,x,u,v,O,q,null)}}let L=x.children;for(let O=0,F=L.length;O<F;O++)A(L[O],u,v,T,w,I)}function P(x){x.target.removeEventListener("dispose",P);for(let v in o){let T=o[v],w=x.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function xg(i,e){function t(){let D=!1,Q=new mt,se=null,he=new mt(0,0,0,0);return{setMask:function(xe){se!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){D=xe},setClear:function(xe,Me,He,oe,Qe){Qe===!0&&(xe*=oe,Me*=oe,He*=oe),Q.set(xe,Me,He,oe),he.equals(Q)===!1&&(i.clearColor(xe,Me,He,oe),he.copy(Q))},reset:function(){D=!1,se=null,he.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,se=null,he=null,xe=null;return{setReversed:function(Me){if(Q!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Q=Me;let oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Me){Me?j(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Me){se!==Me&&!D&&(i.depthMask(Me),se=Me)},setFunc:function(Me){if(Q&&(Me=Bh[Me]),he!==Me){switch(Me){case Jr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Me}},setLocked:function(Me){D=Me},setClear:function(Me){xe!==Me&&(xe=Me,Q&&(Me=1-Me),i.clearDepth(Me))},reset:function(){D=!1,se=null,he=null,xe=null,Q=!1}}}function s(){let D=!1,Q=null,se=null,he=null,xe=null,Me=null,He=null,oe=null,Qe=null;return{setTest:function(Oe){D||(Oe?j(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!D&&(i.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,Se,et){(se!==Oe||he!==Se||xe!==et)&&(i.stencilFunc(Oe,Se,et),se=Oe,he=Se,xe=et)},setOp:function(Oe,Se,et){(Me!==Oe||He!==Se||oe!==et)&&(i.stencilOp(Oe,Se,et),Me=Oe,He=Se,oe=et)},setLocked:function(Oe){D=Oe},setClear:function(Oe){Qe!==Oe&&(i.clearStencil(Oe),Qe=Oe)},reset:function(){D=!1,Q=null,se=null,he=null,xe=null,Me=null,He=null,oe=null,Qe=null}}}let r=new t,a=new n,l=new s,h={},o=new WeakMap,c={},p={},f={},d=new WeakMap,g=[],S=null,_=!1,m=null,M=null,R=null,A=null,P=null,x=null,u=null,v=new qe(0,0,0),T=0,w=!1,I=null,U=null,L=null,O=null,F=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=$>=2);let z=null,le={},be=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Z=new mt().fromArray(be),ce=new mt().fromArray(Le);function pe(D,Q,se,he){let xe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(D,Me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<se;He++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Q+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Me}let me={};me[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),j(i.DEPTH_TEST),a.setFunc(Yi),Ke(!1),je(ol),j(i.CULL_FACE),ke(bi);function j(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Te(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function re(D,Q){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(i.bindFramebuffer(D,Q),f[D]=Q,!0)}function te(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ue(D,Q){let se=g,he=!1;if(D){se=d.get(Q),se===void 0&&(se=[],d.set(Q,se));let xe=D.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,He=xe.length;Me<He;Me++)se[Me]=i.COLOR_ATTACHMENT0+Me;se.length=xe.length,he=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,he=!0);he&&i.drawBuffers(se)}function ye(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let Ie={[yi]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};Ie[hh]=i.MIN,Ie[uh]=i.MAX;let ze={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(D,Q,se,he,xe,Me,He,oe,Qe,Oe){if(D===bi){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),D!==oh){if(D!==m||Oe!==w){if((M!==yi||P!==yi)&&(i.blendEquation(i.FUNC_ADD),M=yi,P=yi),Oe)switch(D){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ll:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}R=null,A=null,x=null,u=null,v.set(0,0,0),T=0,m=D,w=Oe}return}xe=xe||Q,Me=Me||se,He=He||he,(Q!==M||xe!==P)&&(i.blendEquationSeparate(Ie[Q],Ie[xe]),M=Q,P=xe),(se!==R||he!==A||Me!==x||He!==u)&&(i.blendFuncSeparate(ze[se],ze[he],ze[Me],ze[He]),R=se,A=he,x=Me,u=He),(oe.equals(v)===!1||Qe!==T)&&(i.blendColor(oe.r,oe.g,oe.b,Qe),v.copy(oe),T=Qe),m=D,w=!1}function dt(D,Q){D.side===an?Te(i.CULL_FACE):j(i.CULL_FACE);let se=D.side===qt;Q&&(se=!se),Ke(se),D.blending===ls&&D.transparent===!1?ke(bi):ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;l.setTest(he),he&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ze(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function je(D){D!==sh?(j(i.CULL_FACE),D!==U&&(D===ol?i.cullFace(i.BACK):D===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),U=D}function Fe(D){D!==L&&(B&&i.lineWidth(D),L=D)}function Ze(D,Q,se){D?(j(i.POLYGON_OFFSET_FILL),(O!==Q||F!==se)&&(O=Q,F=se,a.getReversed()&&(Q=-Q,se=-se),i.polygonOffset(Q,se))):Te(i.POLYGON_OFFSET_FILL)}function at(D){D?j(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Je(D){D===void 0&&(D=i.TEXTURE0+q-1),z!==D&&(i.activeTexture(D),z=D)}function C(D,Q,se){se===void 0&&(z===null?se=i.TEXTURE0+q-1:se=z);let he=le[se];he===void 0&&(he={type:void 0,texture:void 0},le[se]=he),(he.type!==D||he.texture!==Q)&&(z!==se&&(i.activeTexture(se),z=se),i.bindTexture(D,Q||me[D]),he.type=D,he.texture=Q)}function Re(){let D=le[z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function H(){try{i.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function E(){try{i.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function k(){try{i.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ne(){try{i.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ee(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function ae(D,Q){p[D]!==Q&&(i.pixelStorei(D,Q),p[D]=Q)}function ie(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function J(D){ce.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function K(D,Q){let se=o.get(Q);se===void 0&&(se=new WeakMap,o.set(Q,se));let he=se.get(D);he===void 0&&(he=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,he,he),se.set(D,he))}function fe(D,Q,se){let xe=o.get(Q).get(D);h[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),h[xe]=se)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},z=null,le={},f={},h={},d=new WeakMap,g=[],S=null,_=!1,m=null,M=null,R=null,A=null,P=null,x=null,u=null,v=new qe(0,0,0),T=0,w=!1,I=null,U=null,L=null,O=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:j,disable:Te,bindFramebuffer:re,getBoundFramebuffer:te,drawBuffers:ue,useProgram:ye,setBlending:ke,setMaterial:dt,setFlipSided:Ke,setCullFace:je,setLineWidth:Fe,setPolygonOffset:Ze,setScissorTest:at,activeTexture:Je,bindTexture:C,unbindTexture:Re,compressedTexImage2D:de,compressedTexImage3D:ve,texImage2D:k,texImage3D:ne,pixelStorei:ae,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:b,texSubImage2D:H,texSubImage3D:Ve,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ce,scissor:ie,viewport:J,reset:Pe}}function vg(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Ye,c=new WeakMap,p=new Set,f,d=new WeakMap,g=new Set,S=new FinalizationRegistry(E=>g.delete(E)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return _?new OffscreenCanvas(E,b):Zi("canvas")}function M(E,b,k){let ne=1,ee=Ce(E);if((ee.width>k||ee.height>k)&&(ne=k/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ae=Math.floor(ne*ee.width),ie=Math.floor(ne*ee.height);f===void 0&&(f=m(ae,ie));let J=b?m(ae,ie):f;return J.width=ae,J.height=ie,J.getContext("2d").drawImage(E,0,0,ae,ie),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+ie+")."),J}else return"data"in E&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function R(E){return E.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,b,k,ne,ee,ae=!1){if(E!==null){if(i[E]!==void 0)return i[E];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie;ne&&(ie=e.get("EXT_texture_norm16"),ie||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ie&&(J=ie.R16_EXT),k===i.SHORT&&ie&&(J=ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),b===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ie&&(J=ie.RG16_EXT),k===i.SHORT&&ie&&(J=ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&ie&&(J=ie.RGB16_EXT),k===i.SHORT&&ie&&(J=ie.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let K=ae?Ps:st.getTransfer(ee);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===ct?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ie&&(J=ie.RGBA16_EXT),k===i.SHORT&&ie&&(J=ie.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function u(E,b){let k;return E?b===null||b===_n||b===Mi?k=i.DEPTH24_STENCIL8:b===tn?k=i.DEPTH32F_STENCIL8:b===cs&&(k=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_n||b===Mi?k=i.DEPTH_COMPONENT24:b===tn?k=i.DEPTH_COMPONENT32F:b===cs&&(k=i.DEPTH_COMPONENT16),k}function v(E,b){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==ht&&E.minFilter!==Xt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=new WeakRef(E);n.get(E).__ref=b,g.add(b),S.register(E,b,b)}function w(E){let b=n.get(E).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function I(E){L(E.target)}function U(E){O(E.target)}function L(E){E.removeEventListener("dispose",I),w(E),q(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&p.delete(E)}function O(E){E.removeEventListener("dispose",U),w(E),$(E)}function F(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):L(b))}g.clear(),p.clear()}function q(E){let b=n.get(E);if(b.__webglInit===void 0)return;let k=E.source,ne=d.get(k);if(ne){let ee=ne[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(E),Object.keys(ne).length===0&&d.delete(k)}n.remove(E)}function B(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let k=E.source,ne=d.get(k);delete ne[b.__cacheKey],a.memory.textures--}function $(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&L(k),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ae=0;ae<b.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ne=E.textures;for(let ee=0,ae=ne.length;ee<ae;ee++){let ie=n.get(ne[ee]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(E)}let V=0;function z(){V=0}function le(){return V}function be(E){V=E}function Le(){let E=V;return E>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,E}function Z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ce(E,b){let k=n.get(E);if(E.isVideoTexture&&Ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let ne=E.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(k,E,b);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function pe(E,b){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ke(k,E,b);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function me(E,b){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ke(k,E,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function j(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){dt(k,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Te={[Jn]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},re={[ht]:i.NEAREST,[Aa]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[$t]:i.LINEAR_MIPMAP_LINEAR},te={[Ph]:i.NEVER,[Cl]:i.ALWAYS,[Lh]:i.LESS,[El]:i.LEQUAL,[Dh]:i.EQUAL,[Rl]:i.GEQUAL,[Nh]:i.GREATER,[Uh]:i.NOTEQUAL};function ue(E,b){let k=b.magFilter,ne=b.minFilter;if(b.type===tn&&b.format!==Sn&&b.format!==Cn&&e.has("OES_texture_float_linear")===!1&&((k!==ht||ne!==ht&&ne!==Aa)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=ht,ne=ne!==ht&&ne!==Xt&&b.mipmaps.length>0?Aa:ht),i.texParameteri(E,i.TEXTURE_WRAP_S,Te[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Te[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Te[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,re[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,re[ne]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ht||b.minFilter!==bl&&b.minFilter!==$t||b.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ye(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",I),T(b));let ne=b.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let ae=Z(b);if(ae!==E.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[ae].usedTimes++;let ie=ee[E.__cacheKey];ie!==void 0&&(ee[E.__cacheKey].usedTimes--,ie.usedTimes===0&&B(b)),E.__cacheKey=ae,E.__webglTexture=ee[ae].texture}return k}function Ie(E,b,k){return Math.floor(Math.floor(E/k)/b)}function ze(E,b,k,ne){let ae=E.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,ne,b.data);else{ae.sort((Pe,D)=>Pe.start-D.start);let ie=0;for(let Pe=1;Pe<ae.length;Pe++){let D=ae[ie],Q=ae[Pe],se=D.start+D.count,he=Ie(Q.start,b.width,4),xe=Ie(D.start,b.width,4);Q.start<=se+1&&he===xe&&Ie(Q.start+Q.count-1,b.width,4)===he?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ie,ae[ie]=Q)}ae.length=ie+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Pe=0,D=ae.length;Pe<D;Pe++){let Q=ae[Pe],se=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),xe=se%b.width,Me=Math.floor(se/b.width),He=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,xe,Me,He,oe,k,ne,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ke(E,b,k){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=ye(E,b),ae=b.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+k);let ie=n.get(ae);if(ae.version!==ie.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Qe=b.colorSpace===Hn?null:st.getPrimaries(b.colorSpace),Oe=b.colorSpace===Hn||oe===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=M(b.image,!1,s.maxTextureSize);K=Ae(b,K);let fe=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),D=x(b.internalFormat,fe,Pe,b.normalized,b.colorSpace,b.isVideoTexture);ue(ne,b);let Q,se=b.mipmaps,he=b.isVideoTexture!==!0,xe=ie.__version===void 0||ee===!0,Me=ae.dataReady,He=v(b,K);if(b.isDepthTexture)D=u(b.format===Cn,b.type),xe&&(he?t.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,fe,Pe,null));else if(b.isDataTexture)if(se.length>0){he&&xe&&t.texStorage2D(i.TEXTURE_2D,He,D,se[0].width,se[0].height);for(let oe=0,Qe=se.length;oe<Qe;oe++)Q=se[oe],he?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Pe,Q.data):t.texImage2D(i.TEXTURE_2D,oe,D,Q.width,Q.height,0,fe,Pe,Q.data);b.generateMipmaps=!1}else he?(xe&&t.texStorage2D(i.TEXTURE_2D,He,D,K.width,K.height),Me&&ze(b,K,fe,Pe)):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,fe,Pe,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,D,se[0].width,se[0].height,K.depth);for(let oe=0,Qe=se.length;oe<Qe;oe++)if(Q=se[oe],b.format!==Yt)if(fe!==null)if(he){if(Me)if(b.layerUpdates.size>0){let Oe=Ul(Q.width,Q.height,b.format,b.type);for(let Se of b.layerUpdates){let et=Q.data.subarray(Se*Oe/Q.data.BYTES_PER_ELEMENT,(Se+1)*Oe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Se,Q.width,Q.height,1,fe,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,K.depth,fe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,K.depth,0,Q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,K.depth,fe,Pe,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,K.depth,0,fe,Pe,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{he&&xe&&t.texStorage2D(i.TEXTURE_2D,He,D,se[0].width,se[0].height);for(let oe=0,Qe=se.length;oe<Qe;oe++)Q=se[oe],b.format!==Yt?fe!==null?he?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,D,Q.width,Q.height,0,Q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Pe,Q.data):t.texImage2D(i.TEXTURE_2D,oe,D,Q.width,Q.height,0,fe,Pe,Q.data)}else if(b.isDataArrayTexture)if(he){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,D,K.width,K.height,K.depth),Me)if(b.layerUpdates.size>0){let oe=Ul(K.width,K.height,b.format,b.type);for(let Qe of b.layerUpdates){let Oe=K.data.subarray(Qe*oe/K.data.BYTES_PER_ELEMENT,(Qe+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,K.width,K.height,1,fe,Pe,Oe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,Pe,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,fe,Pe,K.data);else if(b.isData3DTexture)he?(xe&&t.texStorage3D(i.TEXTURE_3D,He,D,K.width,K.height,K.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,Pe,K.data)):t.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,fe,Pe,K.data);else if(b.isFramebufferTexture){if(xe)if(he)t.texStorage2D(i.TEXTURE_2D,He,D,K.width,K.height);else{let oe=K.width,Qe=K.height;for(let Oe=0;Oe<He;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,D,oe,Qe,0,fe,Pe,null),oe>>=1,Qe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==oe){oe.appendChild(K),p.add(b),oe.onpaint=et=>{let yt=et.changedElements;for(let on of p)yt.includes(on.image)&&(on.needsUpdate=!0)},oe.requestPaint();return}let Qe;try{Qe=oe.getElementImageDefaultSize(K)}catch(et){if(et.name!=="InvalidStateError")throw et;oe.requestPaint();return}let Oe=Math.ceil(Qe.width),Se=Math.ceil(Qe.height);if(Oe===0||Se===0)return;(xe||E.__width!==Oe||E.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Oe,E.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Oe,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&xe){let oe=Ce(se[0]);t.texStorage2D(i.TEXTURE_2D,He,D,oe.width,oe.height)}for(let oe=0,Qe=se.length;oe<Qe;oe++)Q=se[oe],he?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,Pe,Q):t.texImage2D(i.TEXTURE_2D,oe,D,fe,Pe,Q);b.generateMipmaps=!1}else if(he){if(xe){let oe=Ce(K);t.texStorage2D(i.TEXTURE_2D,He,D,oe.width,oe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Pe,K)}else t.texImage2D(i.TEXTURE_2D,0,D,fe,Pe,K);R(b)&&b.mipmapsAutoUpdate===!0&&A(ne),ie.__version=ae.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function dt(E,b,k){if(b.image.length!==6)return;let ne=ye(E,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ae=n.get(ee);if(ee.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ie=st.getPrimaries(st.workingColorSpace),J=b.colorSpace===Hn?null:st.getPrimaries(b.colorSpace),K=b.colorSpace===Hn||ie===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Pe=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Se=0;Se<6;Se++)!fe&&!Pe?D[Se]=M(b.image[Se],!0,s.maxCubemapSize):D[Se]=Pe?b.image[Se].image:b.image[Se],D[Se]=Ae(b,D[Se]);let Q=D[0],se=r.convert(b.format,b.colorSpace),he=r.convert(b.type),xe=x(b.internalFormat,se,he,b.normalized,b.colorSpace),Me=b.isVideoTexture!==!0,He=ae.__version===void 0||ne===!0,oe=ee.dataReady,Qe=v(b,Q);ue(i.TEXTURE_CUBE_MAP,b);let Oe;if(b.isDepthTexture){if(xe=u(b.format===Cn,b.type),He)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Q.width,Q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,Q.width,Q.height,0,se,he,null)}else if(fe){Me&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,Q.width,Q.height);for(let Se=0;Se<6;Se++){Oe=D[Se].mipmaps;for(let et=0;et<Oe.length;et++){let yt=Oe[et];b.format!==Yt?se!==null?Me?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,0,0,yt.width,yt.height,se,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,xe,yt.width,yt.height,0,yt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,0,0,yt.width,yt.height,se,he,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et,xe,yt.width,yt.height,0,se,he,yt.data)}}}else{if(Oe=b.mipmaps,Me&&He){Oe.length>0&&Qe++;let Se=Ce(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Pe){Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,D[Se].width,D[Se].height,se,he,D[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,D[Se].width,D[Se].height,0,se,he,D[Se].data);for(let et=0;et<Oe.length;et++){let on=Oe[et].image[Se].image;Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,0,0,on.width,on.height,se,he,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,xe,on.width,on.height,0,se,he,on.data)}}else{Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se,he,D[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,se,he,D[Se]);for(let et=0;et<Oe.length;et++){let yt=Oe[et];Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,0,0,se,he,yt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,et+1,xe,se,he,yt.image[Se])}}}R(b)&&b.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ae.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ke(E,b,k,ne,ee,ae){let ie=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=x(k.internalFormat,ie,J,k.normalized,k.colorSpace),fe=n.get(b),Pe=n.get(k);if(Pe.__renderTarget=b,!fe.__hasExternalTextures){let D=Math.max(1,b.width>>ae),Q=Math.max(1,b.height>>ae);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,K,D,Q,b.depth,0,ie,J,null):t.texImage2D(ee,ae,K,D,Q,0,ie,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),H(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Pe.__webglTexture,0,ve(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Pe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ne=b.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ae=u(b.stencilBuffer,ee),ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;H(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),ae,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,E)}else{let ne=b.textures;for(let ee=0;ee<ne.length;ee++){let ae=ne[ee],ie=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),K=x(ae.internalFormat,ie,J,ae.normalized,ae.colorSpace);H(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),K,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,b,k){let ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(b.depthTexture);ee.__renderTarget=b;let ae=ne?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),ne?j(b.depthTexture,0):ce(b.depthTexture,0);let ie=ee.__webglTexture,J=ve(b),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,fe=b.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Sn)H(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,ie,0);else if(b.depthTexture.format===Cn)H(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(E){let b=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ne}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)Fe(b.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],E,0):Fe(b.__webglFramebuffer,E,0);else if(k){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=i.createRenderbuffer(),je(b.__webglDepthbuffer[ne],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),je(b.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,b,k){let ne=n.get(E);b!==void 0&&Ke(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ze(E)}function Je(E){let b=E.texture,k=n.get(E),ne=n.get(b);E.addEventListener("dispose",U),T(E);let ee=E.textures,ae=E.isWebGLCubeRenderTarget===!0,ie=ee.length>1;if(ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ie)for(let J=0,K=ee.length;J<K;J++){let fe=n.get(ee[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&H(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let fe=r.convert(K.format,K.colorSpace),Pe=r.convert(K.type),D=x(K.internalFormat,fe,Pe,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Q=ve(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),je(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ke(k.__webglFramebuffer[J][K],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Ke(k.__webglFramebuffer[J],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(b)?A(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let J=0,K=ee.length;J<K;J++){let fe=ee[J],Pe=n.get(fe),D=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),ue(D,fe),Ke(k.__webglFramebuffer,E,fe,i.COLOR_ATTACHMENT0+J,D,0),R(fe)&&A(D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),ue(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Ke(k.__webglFramebuffer[K],E,b,i.COLOR_ATTACHMENT0,J,K);else Ke(k.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,J,0);R(b)?A(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ze(E)}function C(E){let b=E.textures;for(let k=0,ne=b.length;k<ne;k++){let ee=b[k];if(R(ee)&&ee.mipmapsAutoUpdate===!0){let ae=P(E),ie=n.get(ee).__webglTexture;t.bindTexture(ae,ie),A(ae),t.unbindTexture()}}}let Re=[];function de(E){if(E.samples>0){if(H(E)===!1){let b=E.textures,k=E.width,ne=E.height,ee=i.COLOR_BUFFER_BIT,ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(E),J=b.length>1;if(J)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);let Pe=n.get(b[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,ee,i.NEAREST),h===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Re.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);let Pe=n.get(b[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&h){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ve(E){return Math.min(s.maxSamples,E.samples)}function H(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(E){let b=a.render.frame;c.get(E)!==b&&(c.set(E,b),E.update())}function Ae(E,b){let k=E.colorSpace,ne=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Is&&k!==Hn&&(st.getTransfer(k)===ct?(ne!==Yt||ee!==Ot)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",k)),b}function Ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(o.width=E.naturalWidth||E.width,o.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(o.width=E.displayWidth,o.height=E.displayHeight):(o.width=E.width,o.height=E.height),o}this.allocateTextureUnit=Le,this.resetTextureUnits=z,this.getTextureUnits=le,this.setTextureUnits=be,this.setTexture2D=ce,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=j,this.rebindTextures=at,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=H,this.dispose=F}function bg(i,e){function t(n,s=Hn){let r,a=st.getTransfer(s);if(n===Ot)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===Yt)return i.RGBA;if(n===Sn)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===Ia)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===si)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ba||n===za||n===Va||n===Ga||n===ar||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ba)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===ro||n===ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===lo||n===or||n===co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:yg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends wn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,o=null,c=null,p=null,f=null,d=null,g=null,S=typeof XRWebGLBinding<"u",_=new Xl,m={},M=t.getContextAttributes(),R=null,A=null,P=[],x=[],u=new Ye,v=null,T=null,w=new Ht;w.viewport=new mt;let I=new Ht;I.viewport=new mt;let U=[w,I],L=new Ta,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=P[Z];return ce===void 0&&(ce=new Qi,P[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=P[Z];return ce===void 0&&(ce=new Qi,P[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=P[Z];return ce===void 0&&(ce=new Qi,P[Z]=ce),ce.getHandSpace()};function q(Z){let ce=x.indexOf(Z.inputSource);if(ce===-1)return;let pe=P[ce];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,o||a),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<P.length;Z++){let ce=x[Z];ce!==null&&(x[Z]=null,P[Z].disconnect(ce))}O=null,F=null,_.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(R),d=null,f=null,p=null,s=null,A=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(u.width,u.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,me=null,j=null;M.depth&&(j=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?Cn:Sn,me=M.stencil?Mi:_n);let Te={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new jt(f.textureWidth,f.textureHeight,{format:Yt,type:Ot,depthTexture:new zn(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new jt(d.framebufferWidth,d.framebufferHeight,{format:Yt,type:Ot,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),o=null,a=await s.requestReferenceSpace(l),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let ce=0;ce<Z.removed.length;ce++){let pe=Z.removed[ce],me=x.indexOf(pe);me>=0&&(x[me]=null,P[me].disconnect(pe))}for(let ce=0;ce<Z.added.length;ce++){let pe=Z.added[ce],me=x.indexOf(pe);if(me===-1){for(let Te=0;Te<P.length;Te++)if(Te>=x.length){x.push(pe),me=Te;break}else if(x[Te]===null){x[Te]=pe,me=Te;break}if(me===-1)break}let j=P[me];j&&j.connect(pe)}}function V(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ce=Z.near,pe=Z.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),L.near=I.near=w.near=ce,L.far=I.far=w.far=pe,(O!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let me=Z.parent,j=L.cameras;V(L,me);for(let Te=0;Te<j.length;Te++)V(j[Te],me);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),z(Z,L,me)};function z(Z,ce,pe){pe===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(Z){h=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let le=null;function be(Z,ce){if(c=ce.getViewerPose(o||a),g=ce,c!==null){let pe=c.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let me=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,me=!0);for(let te=0;te<pe.length;te++){let ue=pe[te],ye=null;if(d!==null)ye=d.getViewport(ue);else{let ze=p.getViewSubImage(f,ue);ye=ze.viewport,te===0&&(e.setRenderTargetTextures(A,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(A))}let Ie=U[te];Ie===void 0&&(Ie=new Ht,Ie.layers.enable(te),Ie.viewport=new mt,U[te]=Ie),Ie.matrix.fromArray(ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ye.x,ye.y,ye.width,ye.height),te===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),me===!0&&L.cameras.push(Ie)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let te=p.getDepthInformation(pe[0]);te&&te.isValid&&te.texture&&_.init(te,s.renderState)}if(j&&j.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let te=0;te<pe.length;te++){let ue=pe[te].camera;if(ue){let ye=m[ue];ye||(ye=new Hs,m[ue]=ye);let Ie=p.getCameraImage(ue);ye.sourceTexture=Ie}}}}for(let pe=0;pe<P.length;pe++){let me=x[pe],j=P[pe];me!==null&&j!==void 0&&j.update(me,ce,o||a)}le&&le(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Le=new pu;Le.setAnimationLoop(be),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},Sg=new ut,wu=new $e;wu.set(-1,0,0,0,1,0,0,0,1);function wg(i,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Ll(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,M,R,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),p(_,m)):m.isMeshPhongMaterial?(r(_,m),c(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),f(_,m),m.isMeshPhysicalMaterial&&d(_,m,A)):m.isMeshMatcapMaterial?(r(_,m),g(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),S(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?h(_,m,M,R):m.isSpriteMaterial?o(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===qt&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===qt&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let M=e.get(m),R=M.envMap,A=M.envMapRotation;R&&(_.envMap.value=R,_.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(wu),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function h(_,m,M,R){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*M,_.scale.value=R*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function p(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function d(_,m,M){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,m){m.matcap&&(_.matcap.value=m.matcap)}function S(_,m){let M=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},r={};function a(M,R){let A=R.program;n.uniformBlockBinding(M,A,s[M.id])}function l(M,R){let A=s[M.id];A===void 0&&(g(M),A=h(M),s[M.id]=A,M.addEventListener("dispose",_));let P=R.program;n.updateUBOMapping(M,P);let x=e.render.frame;r[M.id]!==x&&(o(M),r[M.id]=x)}function h(M){let R=i.createBuffer(),A=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function o(M){let R=s[M.id],A=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let x=0,u=A.length;x<u;x++){let v=A[x];if(Array.isArray(v))for(let T=0,w=v.length;T<w;T++)c(v[T],x,T,P);else c(v,x,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,R,A,P){if(f(M,R,A,P)===!0){let x=M.__offset,u=M.value;if(Array.isArray(u)){let v=0;for(let T=0;T<u.length;T++){let w=u[T],I=S(w,!0);p(w,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function p(M,R,A){typeof M=="number"||typeof M=="boolean"?R[A]=M:M.isMatrix3?(R[A]=M.elements[0],R[A+1]=M.elements[1],R[A+2]=M.elements[2],R[A+3]=0,R[A+4]=M.elements[3],R[A+5]=M.elements[4],R[A+6]=M.elements[5],R[A+7]=0,R[A+8]=M.elements[6],R[A+9]=M.elements[7],R[A+10]=M.elements[8],R[A+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-A),A):M.toArray(R,A)}function f(M,R,A,P){let x=M.value,u=R+"_"+A;if(Array.isArray(x)){P[u]===void 0&&(P[u]=[]);let v=P[u],T=!1;for(let w=0;w<x.length;w++)d(x[w],v,w)===!0&&(T=!0);return T}return d(x,P,u)}function d(M,R,A){if(R[A]===void 0)return typeof M=="number"||typeof M=="boolean"?R[A]=M:ArrayBuffer.isView(M)?R[A]=M.slice():R[A]=M.clone(),!0;{let P=R[A];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return R[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function g(M){let R=M.uniforms,A=0,P=16;for(let u=0,v=R.length;u<v;u++){let T=Array.isArray(R[u])?R[u]:[R[u]];for(let w=0,I=T.length;w<I;w++){let U=T[w],L=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(R[u])||Array.isArray(U.value),F=A;for(let B=0,$=L.length;B<$;B++){let V=L[B],z=S(V,O),le=A%P,be=le%z.boundary,Le=le+be;A+=be,Le!==0&&P-Le<z.storage&&(A+=P-Le),B===0&&(F=A),A+=z.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((A-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let x=A%P;return x>0&&(A+=P-x),M.__size=A,M.__cache={},this}function S(M,R){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(M){let R=M.target;R.removeEventListener("dispose",_),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:m}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function Eg(){return In===null&&(In=new Bn(Ag,16,16,si,gn),In.name="DFG_LUT",In.minFilter=Xt,In.magFilter=Xt,In.wrapS=yn,In.wrapT=yn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var xo=class{constructor(e={}){let{canvas:t=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ot}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=d,_=new Set([Da,La,Pa]),m=new Set([Ot,_n,cs,Mi,Ra,Ca]),M=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,x=null,u=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,U=null,L=null,O=null,F=null;this._outputColorSpace=bt;let q=0,B=0,$=null,V=-1,z=null,le=new mt,be=new mt,Le=null,Z=new qe(0),ce=0,pe=t.width,me=t.height,j=1,Te=null,re=null,te=new mt(0,0,pe,me),ue=new mt(0,0,pe,me),ye=!1,Ie=new jn,ze=new ha,ke=!1,dt=!1,Ke=new ut,je=new W,Fe=new mt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Je(){return $===null?j:1}let C=n;function Re(y,N){return t.getContext(y,N)}let de,ve,H,Ve,Ae,Ce,E,b,k,ne,ee,ae,ie,J,K,fe,Pe,D,Q,se,he,xe,Me;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),C===null){let N="webgl2";if(C=Re(N,y),C===null)throw Re(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(y){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ge("WebGLRenderer: "+y.message),y}function He(){de=new km(C),de.init(),he=new bg(C,de),ve=new Em(C,de,e,he),H=new xg(C,de),ve.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),L=C.createFramebuffer(),O=C.createFramebuffer(),F=C.createFramebuffer(),Ve=new Vm(C),Ae=new sg,Ce=new vg(C,de,H,Ae,ve,he,Ve),E=new Om(w),b=new Bd(C),xe=new Tm(C,b),k=new Bm(C,b,Ve,xe),ne=new Hm(C,k,b,xe,Ve),D=new Gm(C,ve,Ce),K=new Rm(Ae),ee=new ig(w,E,de,ve,xe,K),ae=new wg(w,Ae),ie=new ag,J=new dg(de),Pe=new wm(w,E,H,ne,g,h),fe=new gg(w,ne,ve),Me=new Tg(C,Ve,ve,H),Q=new Am(C,de,Ve),se=new zm(C,de,Ve),Ve.programs=ee.programs,w.capabilities=ve,w.extensions=de,w.properties=Ae,w.renderLists=ie,w.shadowMap=fe,w.state=H,w.info=Ve}S!==Ot&&(T=new Xm(S,t.width,t.height,l,s,r));let oe=new ql(w,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=de.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=de.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y===void 0||y===j||(j=y,this.setSize(pe,me,!1))},this.getSize=function(y){return y.set(pe,me)},this.setSize=function(y,N,Y=!0){if(oe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=y,me=N,t.width=Math.floor(y*j),t.height=Math.floor(N*j),Y===!0&&(t.style.width=y+"px",t.style.height=N+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(pe*j,me*j).floor()},this.setDrawingBufferSize=function(y,N,Y){pe=y,me=N,j=Y,t.width=Math.floor(y*Y),t.height=Math.floor(N*Y),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(S===Ot){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(le)},this.getViewport=function(y){return y.copy(te)},this.setViewport=function(y,N,Y,G){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,N,Y,G),H.viewport(le.copy(te).multiplyScalar(Je()).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,N,Y,G){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,N,Y,G),H.scissor(be.copy(ue).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(y){H.setScissorTest(ye=y)},this.setOpaqueSort=function(y){Te=y},this.setTransparentSort=function(y){re=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,Y=!0){let G=0;if(y){let X=!1;if($!==null){let _e=$.texture.format;X=_.has(_e)}if(X){let _e=$.texture.type,De=m.has(_e),ge=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Be=ge.r,We=ge.g,it=ge.b;De?(M[0]=Be,M[1]=We,M[2]=it,M[3]=Ee,C.clearBufferuiv(C.COLOR,0,M)):(R[0]=Be,R[1]=We,R[2]=it,R[3]=Ee,C.clearBufferiv(C.COLOR,0,R))}else G|=C.COLOR_BUFFER_BIT}N&&(G|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),T!==null&&T.dispose(),Pe.dispose(),ie.dispose(),J.dispose(),Ce.dispose(),Ae.dispose(),E.dispose(),ne.dispose(),k.dispose(),xe.dispose(),Me.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",rc),oe.removeEventListener("sessionend",ac),oi.stop()};function Qe(y){y.preventDefault(),Ls("WebGLRenderer: Context Lost."),I=!0}function Oe(){Ls("WebGLRenderer: Context Restored."),I=!1;let y=Ve.autoReset,N=fe.enabled,Y=fe.autoUpdate,G=fe.needsUpdate,X=fe.type;He(),Ve.autoReset=y,fe.enabled=N,fe.autoUpdate=Y,fe.needsUpdate=G,fe.type=X}function Se(y){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function et(y){let N=y.target;N.removeEventListener("dispose",et),yt(N)}function yt(y){on(y),Ae.remove(y)}function on(y){let N=Ae.get(y).programs;N!==void 0&&(N.forEach(function(Y){ee.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,Y,G,X,_e){N===null&&(N=Ze);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,ge=Wu(y,N,Y,G,X);H.setMaterial(G,De);let Ee=Y.index,Be=1;if(G.wireframe===!0){if(Ee=k.getWireframeAttribute(Y),Ee===void 0)return;Be=2}let We=Y.drawRange,it=Y.attributes.position,Ue=We.start*Be,nt=(We.start+We.count)*Be;_e!==null&&(Ue=Math.max(Ue,_e.start*Be),nt=Math.min(nt,(_e.start+_e.count)*Be)),Ee!==null?(Ue=Math.max(Ue,0),nt=Math.min(nt,Ee.count)):it!=null&&(Ue=Math.max(Ue,0),nt=Math.min(nt,it.count));let vt=nt-Ue;if(vt<0||vt===1/0)return;xe.setup(X,G,ge,Y,Ee);let pt,ft=Q;if(Ee!==null&&(pt=b.get(Ee),ft=se,ft.setIndex(pt)),X.isMesh)G.wireframe===!0?(H.setLineWidth(G.wireframeLinewidth*Je()),ft.setMode(C.LINES)):ft.setMode(C.TRIANGLES);else if(X.isLine){let Lt=G.linewidth;Lt===void 0&&(Lt=1),H.setLineWidth(Lt*Je()),X.isLineSegments?ft.setMode(C.LINES):X.isLineLoop?ft.setMode(C.LINE_LOOP):ft.setMode(C.LINE_STRIP)}else X.isPoints?ft.setMode(C.POINTS):X.isSprite&&ft.setMode(C.TRIANGLES);if(X.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Lt=X._multiDrawStarts,Ne=X._multiDrawCounts,Vt=X._multiDrawCount,lt=Ee?b.get(Ee).bytesPerElement:1,li=Ae.get(G).currentProgram.getUniforms();for(let Dt=0;Dt<Vt;Dt++)li.setValue(C,"_gl_DrawID",Dt),ft.render(Lt[Dt]/lt,Ne[Dt])}else if(X.isInstancedMesh)ft.renderInstances(Ue,vt,X.count);else if(Y.isInstancedBufferGeometry){let Lt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Lt);ft.renderInstances(Ue,vt,Ne)}else ft.render(Ue,vt)};function sc(y,N,Y,G){U!==null&&y.isNodeMaterial&&U.setObject(G,y),ke===!0&&K.setState(y,Y,!1),y.transparent===!0&&y.side===an&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,ps(y,N,G),y.side=ni,y.needsUpdate=!0,ps(y,N,G),y.side=an):ps(y,N,G)}this.compile=function(y,N,Y=null){Y===null&&(Y=y),U!==null&&U.renderStart(y,N,Y),x=J.get(Y),x.init(N),v.push(x),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),y!==Y&&y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights(),U!==null&&U.updateLights(x.state.lightsArray),dt=this.localClippingEnabled,ke=K.init(this.clippingPlanes,dt),ke===!0&&K.setGlobalState(this.clippingPlanes,N),U!==null&&fe.render(x.state.shadowsArray,Y,N);let G=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let ge=_e[De];sc(ge,Y,N,X),G.add(ge)}else sc(_e,Y,N,X),G.add(_e)}),x=v.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(y,N,Y=null){let G=this.compile(y,N,Y);return new Promise(X=>{function _e(){if(G.forEach(function(De){let Ee=Ae.get(De).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(De)}),G.size===0){X(y);return}setTimeout(_e,10)}de.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let wo=null;function Gu(y){wo&&wo(y)}function rc(){oi.stop()}function ac(){oi.start()}let oi=new pu;oi.setAnimationLoop(Gu),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(y){wo=y,oe.setAnimationLoop(y),y===null?oi.stop():oi.start()},oe.addEventListener("sessionstart",rc),oe.addEventListener("sessionend",ac),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(y,N);let Y=oe.enabled===!0&&oe.isPresenting===!0,G=T!==null&&($===null||Y)&&T.begin(w,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,N,$),x=J.get(y,v.length),x.init(N),x.state.textureUnits=Ce.getTextureUnits(),v.push(x),Ke.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ze.setFromArrayCamera(N):Ie.setFromProjectionMatrix(Ke,sn,N.reversedDepth),dt=this.localClippingEnabled,ke=K.init(this.clippingPlanes,dt),P=ie.get(y,u.length),P.init(),u.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let De=w.xr.getDepthSensingMesh();De!==null&&To(De,N,-1/0,w.sortObjects)}To(y,N,0,w.sortObjects),P.finish(),U!==null&&U.updateLights(x.state.lightsArray),w.sortObjects===!0&&P.sort(Te,re),at=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,at&&Pe.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),ke===!0&&K.beginShadows();let X=x.state.shadowsArray;if(fe.render(X,y,N),ke===!0&&K.endShadows(),(G&&T.hasRenderPass())===!1){let De=P.opaque,ge=P.transmissive;if(x.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(ge.length>0)for(let Be=0,We=Ee.length;Be<We;Be++){let it=Ee[Be];lc(De,ge,y,it)}at&&Pe.render(y);for(let Be=0,We=Ee.length;Be<We;Be++){let it=Ee[Be];oc(P,y,it,it.viewport)}}else ge.length>0&&lc(De,ge,y,N),at&&Pe.render(y),oc(P,y,N)}$!==null&&B===0&&(Ce.updateMultisampleRenderTarget($),Ce.updateRenderTargetMipmap($)),G&&T.end(w),y.isScene===!0&&y.onAfterRender(w,y,N),xe.resetDefaultState(),V=-1,z=null,v.pop(),v.length>0?(x=v[v.length-1],Ce.setTextureUnits(x.state.textureUnits),ke===!0&&K.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,u.pop(),u.length>0?P=u[u.length-1]:P=null,U!==null&&U.renderEnd()};function To(y,N,Y,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)x.pushLight(y),y.castShadow&&x.pushShadow(y);else if(y.isSprite){let De=N.isArrayCamera?ze:Ie;if(!y.frustumCulled||y.intersectsFrustum(De)){G&&Fe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ke);let ge=ne.update(y),Ee=y.material;Ee.visible&&P.push(y,ge,Ee,Y,Fe.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let De=N.isArrayCamera?ze:Ie;if(!y.frustumCulled||y.intersectsFrustum(De)){let ge=ne.update(y),Ee=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Fe.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Fe.copy(ge.boundingSphere.center)),Fe.applyMatrix4(y.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ee)){let Be=ge.groups;for(let We=0,it=Be.length;We<it;We++){let Ue=Be[We],nt=Ee[Ue.materialIndex];nt&&nt.visible&&P.push(y,ge,nt,Y,Fe.z,Ue,N)}}else Ee.visible&&P.push(y,ge,Ee,Y,Fe.z,null,N)}}}let _e=y.children;for(let De=0,ge=_e.length;De<ge;De++)To(_e[De],N,Y,G)}function oc(y,N,Y,G){let{opaque:X,transmissive:_e,transparent:De}=y;x.setupLightsView(Y),ke===!0&&K.setGlobalState(w.clippingPlanes,Y),G&&H.viewport(le.copy(G)),X.length>0&&pr(X,N,Y),_e.length>0&&pr(_e,N,Y),De.length>0&&pr(De,N,Y),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function lc(y,N,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[G.id]===void 0){let Ue=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[G.id]=new jt(1,1,{generateMipmaps:!0,type:Ue?gn:Ot,minFilter:$t,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let _e=x.state.transmissionRenderTarget[G.id],De=G.viewport||le;_e.setSize(De.z*w.transmissionResolutionScale,De.w*w.transmissionResolutionScale);let ge=w.getRenderTarget(),Ee=w.getActiveCubeFace(),Be=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(Z),ce=w.getClearAlpha(),ce<1&&w.setClearColor(16777215,.5),w.clear(),at&&Pe.render(Y);let We=w.toneMapping;w.toneMapping=Rn;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),x.setupLightsView(G),ke===!0&&K.setGlobalState(w.clippingPlanes,G),pr(y,Y,G),Ce.updateMultisampleRenderTarget(_e),Ce.updateRenderTargetMipmap(_e),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let nt=0,vt=N.length;nt<vt;nt++){let pt=N[nt],{object:ft,geometry:Lt,material:Ne,group:Vt}=pt;if(Ne.side===an&&ft.layers.test(G.layers)){let lt=Ne.side;Ne.side=qt,Ne.needsUpdate=!0,cc(ft,Y,G,Lt,Ne,Vt),Ne.side=lt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ce.updateMultisampleRenderTarget(_e),Ce.updateRenderTargetMipmap(_e))}w.setRenderTarget(ge,Ee,Be),w.setClearColor(Z,ce),it!==void 0&&(G.viewport=it),w.toneMapping=We}function pr(y,N,Y){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,_e=y.length;X<_e;X++){let De=y[X],{object:ge,geometry:Ee,group:Be}=De,We=De.material;We.allowOverride===!0&&G!==null&&(We=G),ge.layers.test(Y.layers)&&cc(ge,N,Y,Ee,We,Be)}}function cc(y,N,Y,G,X,_e){U!==null&&X.isNodeMaterial&&U.setObject(y,X),y.onBeforeRender(w,N,Y,G,X,_e),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(w,N,Y,G,y,_e),X.transparent===!0&&X.side===an&&X.forceSinglePass===!1?(X.side=qt,X.needsUpdate=!0,w.renderBufferDirect(Y,N,G,X,y,_e),X.side=ni,X.needsUpdate=!0,w.renderBufferDirect(Y,N,G,X,y,_e),X.side=an):w.renderBufferDirect(Y,N,G,X,y,_e),y.onAfterRender(w,N,Y,G,X,_e)}function hc(y){let N=0;for(let Y of y)Y.texture!==null&&N++;return N}function ps(y,N,Y){N.isScene!==!0&&(N=Ze);let G=Ae.get(y),X=x.state.lights,_e=x.state.shadowsArray,De=X.state.version,ge=ee.getParameters(y,X.state,_e,N,Y,x.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(ge),Be=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let We=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=E.get(y.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",et),Be=new Map,G.programs=Be,G.programVariants=new Map);let it=Be.get(Ee);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===De)return dc(y,ge),it}else ge.uniforms=ee.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,Y,ge),y.onBeforeCompile(ge,w),it=ee.acquireProgram(ge,Ee),Be.set(Ee,it),G.uniforms=ge.uniforms;let Ue=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ue.clippingPlanes=K.uniform),dc(y,ge),G.needsLights=qu(y),G.lightsStateVersion=De,G.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=hc(x.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function Hu(y,N,Y,G,X){let _e=Ae.get(y),De=_e.currentProgram.id+","+G+","+X,ge=_e.programVariants.get(De);return ge===void 0?(ge=ps(y,N,Y),_e.programVariants.set(De,ge)):(_e.currentProgram=ge,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=X),ge}function uc(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=us.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function dc(y,N){let Y=Ae.get(y);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Wu(y,N,Y,G,X){N.isScene!==!0&&(N=Ze),Ce.resetTextureUnits();let _e=N.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ge=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:st.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Be=E.get(G.envMap||De,Ee),We=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color,pt=Rn;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=w.toneMapping);let ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Lt=ft!==void 0?ft.length:0,Ne=Ae.get(G),Vt=x.state.lights;if(ke===!0&&(dt===!0||y!==z)){let _t=y===z&&G.id===V;K.setState(G,y,_t)}let lt=!1,li=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Vt.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Be||G.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection)||Ne.vertexAlphas!==We||Ne.vertexTangents!==it||Ne.morphTargets!==Ue||Ne.morphNormals!==nt||Ne.morphColors!==vt||Ne.morphTargetsCount!==Lt||Ne.numLightProbeGrids!==hc(x.state.lightProbeGridArray)?lt=!0:(Ne.outputColorSpace!==ge||Ne.toneMapping!==pt)&&(li=!0):(lt=!0,Ne.__version=G.version);let Dt=Ne.currentProgram;(lt===!0||li===!0)&&(Dt=li===!0?Hu(G,N,X,ge,pt):ps(G,N,X),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Dt,Ne));let mr=!1,Wn=!1,ci=!1,ot=Dt.getUniforms(),Et=Ne.uniforms;if(H.useProgram(Dt.program)&&(mr=!0,Wn=!0,ci=!0),G.id!==V&&(V=G.id,Wn=!0),mr||z!==y){H.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ot.setValue(C,"projectionMatrix",y.projectionMatrix),ot.setValue(C,"viewMatrix",y.matrixWorldInverse);let wt=ot.map.cameraPosition;wt!==void 0&&wt.setValue(C,je.setFromMatrixPosition(y.matrixWorld)),ve.logarithmicDepthBuffer&&ot.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),z!==y&&(z=y,Wn=!0,ci=!0)}if(Ne.needsLights&&(Vt.state.sunShadowMap.length>0&&ot.setValue(C,"sunShadowMap",Vt.state.sunShadowMap,Ce),Vt.state.directionalShadowMap.length>0&&ot.setValue(C,"directionalShadowMap",Vt.state.directionalShadowMap,Ce),Vt.state.spotShadowMap.length>0&&ot.setValue(C,"spotShadowMap",Vt.state.spotShadowMap,Ce),Vt.state.pointShadowMap.length>0&&ot.setValue(C,"pointShadowMap",Vt.state.pointShadowMap,Ce)),X.isSkinnedMesh){ot.setOptional(C,X,"bindMatrix"),ot.setOptional(C,X,"bindMatrixInverse");let _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ot.setValue(C,"boneTexture",_t.boneTexture,Ce))}X.isBatchedMesh&&(ot.setOptional(C,X,"batchingTexture"),ot.setValue(C,"batchingTexture",X._matricesTexture,Ce),ot.setOptional(C,X,"batchingIdTexture"),ot.setValue(C,"batchingIdTexture",X._indirectTexture,Ce),ot.setOptional(C,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(C,"batchingColorTexture",X._colorsTexture,Ce));let ln=Y.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&D.update(X,Y,Dt),(Wn||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,ot.setValue(C,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Et.envMapIntensity.value=N.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=Eg()),Wn){if(ot.setValue(C,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&Xu(Et,ci),_e&&G.fog===!0&&ae.refreshFogUniforms(Et,_e),ae.refreshMaterialUniforms(Et,G,j,me,x.state.transmissionRenderTarget[y.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let _t=A,wt=0;for(let xn of x.state.lightProbeGridArray)xn.texture!==null&&(_t.textures[wt]=xn.texture,_t.min[wt]=xn.boundingBox.min,_t.max[wt]=xn.boundingBox.max,_t.resolution[wt]=xn.resolution,_t.intensity[wt]=xn.intensity,wt++);for(let xn in _t)_t[xn].length=wt;Et.probesSH.value=_t.textures,Et.probesMin.value=_t.min,Et.probesMax.value=_t.max,Et.probesResolution.value=_t.resolution,Et.probesIntensity.value=_t.intensity}us.upload(C,uc(Ne),Et,Ce)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(us.upload(C,uc(Ne),Et,Ce),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(C,"center",X.center),ot.setValue(C,"modelViewMatrix",X.modelViewMatrix),ot.setValue(C,"normalMatrix",X.normalMatrix),ot.setValue(C,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let wt=0,xn=_t.length;wt<xn;wt++){let pc=_t[wt];Me.update(pc,Dt),Me.bind(pc,Dt)}}return Dt}function Xu(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function qu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,N,Y){let G=Ae.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ae.get(y.texture).__webglTexture=N,Ae.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let Y=Ae.get(y);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,Y=0){$=y,q=N,B=Y;let G=null,X=!1,_e=!1;if(y){let ge=Ae.get(y);if(ge.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(C.FRAMEBUFFER,ge.__webglFramebuffer),le.copy(y.viewport),be.copy(y.scissor),Le=y.scissorTest,H.viewport(le),H.scissor(be),H.setScissorTest(Le),V=-1;return}else if(ge.__webglFramebuffer===void 0)Ce.setupRenderTarget(y);else if(ge.__hasExternalTextures)Ce.rebindTextures(y,Ae.get(y.texture).__webglTexture,Ae.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let We=y.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&Ae.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Be=Ae.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?G=Be[N][Y]:G=Be[N],X=!0):y.samples>0&&Ce.useMultisampledRTT(y)===!1?G=Ae.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?G=Be[Y]:G=Be,le.copy(y.viewport),be.copy(y.scissor),Le=y.scissorTest}else le.copy(te).multiplyScalar(j).round(),be.copy(ue).multiplyScalar(j).round(),Le=ye;if(Y!==0&&(G=L),H.bindFramebuffer(C.FRAMEBUFFER,G)&&H.drawBuffers(y,G),H.viewport(le),H.scissor(be),H.setScissorTest(Le),X){let ge=Ae.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,Y)}else if(_e){let ge=N;for(let Ee=0;Ee<y.textures.length;Ee++){let Be=Ae.get(y.textures[Ee]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ee,Be.__webglTexture,Y,ge)}}else if(y!==null&&Y!==0){let ge=Ae.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,Y)}V=-1};function fc(y){let N=Ae.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=ve.textureFormatReadable(y.format),N.__typeReadable=ve.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,Y,G,X,_e,De,ge=0){if(!(y&&y.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Be=H.getBoundFramebuffer(C.READ_FRAMEBUFFER);H.bindFramebuffer(C.READ_FRAMEBUFFER,Ee);try{let We=y.textures[ge],it=We.format,Ue=We.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge);let nt=fc(We);if(nt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&Y>=0&&Y<=y.height-X&&C.readPixels(N,Y,G,X,he.convert(it),he.convert(Ue),_e)}finally{H.bindFramebuffer(C.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,N,Y,G,X,_e,De,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(N>=0&&N<=y.width-G&&Y>=0&&Y<=y.height-X){let Be=H.getBoundFramebuffer(C.READ_FRAMEBUFFER);H.bindFramebuffer(C.READ_FRAMEBUFFER,Ee);let We=y.textures[ge],it=We.format,Ue=We.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge);let nt=fc(We);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,vt),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(N,Y,G,X,he.convert(it),he.convert(Ue),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(C.READ_FRAMEBUFFER,Be);let pt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await kh(C,pt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,vt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(vt),C.deleteSync(pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(y.image.width*G),_e=Math.floor(y.image.height*G),De=N!==null?N.x:0,ge=N!==null?N.y:0;Ce.setTexture2D(y,0),H.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,De,ge,X,_e),H.unbindTexture()},this.copyTextureToTexture=function(y,N,Y=null,G=null,X=0,_e=0){let De,ge,Ee,Be,We,it,Ue,nt,vt,pt=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(Y!==null)De=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,We=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-X);De=Math.floor(y.width*ot),ge=Math.floor(y.height*ot),y.isDataArrayTexture?Ee=pt.depth:y.isData3DTexture?Ee=Math.floor(pt.depth*ot):Ee=1,Be=0,We=0,it=0}G!==null?(Ue=G.x,nt=G.y,vt=G.z):(Ue=0,nt=0,vt=0);let ft=he.convert(N.format),Lt=he.convert(N.type),Ne;N.isData3DTexture?(Ce.setTexture3D(N,0),Ne=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ce.setTexture2DArray(N,0),Ne=C.TEXTURE_2D_ARRAY):(Ce.setTexture2D(N,0),Ne=C.TEXTURE_2D),H.activeTexture(C.TEXTURE0),H.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),H.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),H.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let Vt=H.getParameter(C.UNPACK_ROW_LENGTH),lt=H.getParameter(C.UNPACK_IMAGE_HEIGHT),li=H.getParameter(C.UNPACK_SKIP_PIXELS),Dt=H.getParameter(C.UNPACK_SKIP_ROWS),mr=H.getParameter(C.UNPACK_SKIP_IMAGES);H.pixelStorei(C.UNPACK_ROW_LENGTH,pt.width),H.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pt.height),H.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),H.pixelStorei(C.UNPACK_SKIP_ROWS,We),H.pixelStorei(C.UNPACK_SKIP_IMAGES,it);let Wn=y.isDataArrayTexture||y.isData3DTexture,ci=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let ot=Ae.get(y),Et=Ae.get(N),ln=Ae.get(ot.__renderTarget),_t=Ae.get(Et.__renderTarget);H.bindFramebuffer(C.READ_FRAMEBUFFER,ln.__webglFramebuffer),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let wt=0;wt<Ee;wt++)Wn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(y).__webglTexture,X,it+wt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(N).__webglTexture,_e,vt+wt)),C.blitFramebuffer(Be,We,Be+De,We+ge,Ue,nt,Ue+De,nt+ge,C.DEPTH_BUFFER_BIT,C.NEAREST);H.bindFramebuffer(C.READ_FRAMEBUFFER,null),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Ae.has(y)){let ot=Ae.get(y),Et=Ae.get(N);H.bindFramebuffer(C.READ_FRAMEBUFFER,O),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,F);for(let ln=0;ln<Ee;ln++)Wn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ot.__webglTexture,X,it+ln):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ot.__webglTexture,X),ci?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.__webglTexture,_e,vt+ln):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Et.__webglTexture,_e),X!==0?C.blitFramebuffer(Be,We,Be+De,We+ge,Ue,nt,Ue+De,nt+ge,C.COLOR_BUFFER_BIT,C.NEAREST):ci?C.copyTexSubImage3D(Ne,_e,Ue,nt,vt+ln,Be,We,De,ge):C.copyTexSubImage2D(Ne,_e,Ue,nt,Be,We,De,ge);H.bindFramebuffer(C.READ_FRAMEBUFFER,null),H.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ci?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(Ne,_e,Ue,nt,vt,De,ge,Ee,ft,Lt,pt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Ne,_e,Ue,nt,vt,pt.width,pt.height,Ee,ft,pt.data):C.texSubImage3D(Ne,_e,Ue,nt,vt,De,ge,Ee,ft,Lt,pt):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,Ue,nt,De,ge,ft,Lt,pt.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,Ue,nt,pt.width,pt.height,ft,pt.data):C.texSubImage2D(C.TEXTURE_2D,_e,Ue,nt,De,ge,ft,Lt,pt);H.pixelStorei(C.UNPACK_ROW_LENGTH,Vt),H.pixelStorei(C.UNPACK_IMAGE_HEIGHT,lt),H.pixelStorei(C.UNPACK_SKIP_PIXELS,li),H.pixelStorei(C.UNPACK_SKIP_ROWS,Dt),H.pixelStorei(C.UNPACK_SKIP_IMAGES,mr),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&C.generateMipmap(Ne),H.unbindTexture()},this.initRenderTarget=function(y){Ae.get(y).__webglFramebuffer===void 0&&Ce.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ce.setTextureCube(y,0):y.isData3DTexture?Ce.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ce.setTexture2DArray(y,0):Ce.setTexture2D(y,0),H.unbindTexture()},this.resetState=function(){q=0,B=0,$=null,H.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function $l(i,e,t){return i[1]*e*t+(t-1-i[2])*e+i[0]+1}function Zl(i){let e=i[3],t=i[4].split("+"),n=/(_stairs|_door|_trapdoor|_button|_gate|_sign|furnace|chest|ladder|piston|observer|dispenser|dropper|bed)$/.test(e),s=t.find(c=>["left","right","back","front"].includes(c))||null,r=t.find(c=>["top","bottom","upper","lower","double"].includes(c))||null,a=e.endsWith("_door"),l=a?t.includes("hinge_left")?"left":t.includes("hinge_right")?"right":"unknown":null,h=a||e.endsWith("trapdoor")?t.includes("open")?!0:t.includes("closed")?!1:null:null,o={left:"\u2190",right:"\u2192",front:"\u2193",back:"\u2191"}[s]||(n?"?":"");return{direction:s,directionRole:e.endsWith("_stairs")?"ascent":a?"front":n?"facing":null,arrow:o,half:r,hinge:l,open:h,needsCheck:i[6]!=="checked"||n&&!s||l==="unknown"||a&&h===null}}var Jl={smooth_quartz:"e6e9e8",gray_concrete:"454f5b",smooth_quartz_slab:"edf0ee",smooth_quartz_stairs:"dce4e6",andesite_slab:"929fa7",gray_stained_glass_pane:"90b4c6",cyan_stained_glass:"4dcad5",polished_deepslate_wall:"566371",brown_wool:"945635",cyan_concrete:"14afc6",black_stained_glass_pane:"506b7e",stone_slab:"afbcc0",black_carpet:"212934",polished_granite:"a5705c",acacia_trapdoor:"bf6536",lantern:"ffb544",gray_wool:"717b83",iron_trapdoor:"d3dadd",white_carpet:"ffffff",sea_lantern:"fff2ac",dark_oak_trapdoor:"573622",dark_oak_door:"845130",polished_andesite:"a4abad",gray_carpet:"737988",cyan_carpet:"229fa6",light_gray_carpet:"afb1b6",black_wool:"232631",water:"1ba9de",red_carpet:"db5751",grass_block:"82ae4c",flower_pot:"b76845",orange_tulip:"ff951e",red_tulip:"fa3529",white_tulip:"fffde7",poppy:"eb3232",dandelion:"ffdc26",black_stained_glass:"4b4c51",mangrove_trapdoor:"ae4336",oak_leaves:"6da330",cherry_leaves:"e7a5af",iron_bars:"bdbdc0",ladder:"b88853",chest:"ae6835",pale_oak_slab:"e8dfd9",pale_oak_stairs:"e8dfd9",azure_bluet:"f6edcd",stone:"7e7e7e",stone_bricks:"9a9ca2",cobblestone:"6a6c68",smooth_stone:"9e9e9e",deepslate_tiles:"4a4b51",deepslate_bricks:"505157",cobbled_deepslate:"4d4d50",polished_deepslate:"484849",blackstone:"2a2328",oak_planks:"a2824e",spruce_planks:"87643b",birch_planks:"c0af79",acacia_planks:"a85a32",dark_oak_planks:"422b14",cherry_planks:"e2b2ac",bamboo_planks:"c1ad50",end_stone:"dbde9e",stripped_oak_log:"b19056",stripped_spruce_log:"91703f",stripped_dark_oak_log:"5f452a",stripped_birch_log:"c4b076",oak_log:"6d5532",spruce_log:"4a3218",stripped_spruce_wood:"91703f",barrel:"86643a",bricks:"966153",mud_bricks:"96694b",terracotta:"985e43",white_concrete:"cfd5d6",white_wool:"e9ecec",polished_diorite:"c0c1c2",light_gray_concrete:"7d7d73",black_concrete:"080a0f",brown_concrete:"603b1f",red_wool:"a02722",red_concrete:"8e2020",yellow_concrete:"f0af15",hay_block:"a58b0c",blue_concrete:"2c2e8f",light_blue_concrete:"2389c6",green_concrete:"495b24",sandstone:"dfd6aa",sand:"dbcfa3",gravel:"837f7e",dirt:"866043",dirt_path:"947941",prismarine:"639c97",lime_wool:"7cb518",light_gray_wool:"b9bbb8",stripped_birch_wood:"d9c795",stripped_oak_wood:"b19056",lightning_rod:"c46d54",jungle_slab:"a07351",mushroom_stem:"e4dbc9",stripped_mangrove_log:"ab4030",mangrove_log:"5d3128",dead_brain_coral_block:"8d8179",dark_oak_fence:"4e341d",dark_oak_fence_gate:"4e341d",note_block:"5d3a28",brown_banner:"a35a2b",black_banner:"2a2326",red_banner:"b52d27",orange_banner:"f39a2b",snow:"f7fbfb",ochre_froglight:"f8e9b0",shroomlight:"f29a4a",birch_leaves:"6f8f4a",jungle_planks:"a07351",mangrove_planks:"763531",lectern:"ae8a53",bookshelf:"8a6a43",crafting_table:"7d5a38",loom:"9a7a55",mossy_cobblestone:"6b7a5c",mossy_stone_bricks:"737a69",andesite:"888889",diorite:"bdbcbd",tuff:"6c6d66",polished_tuff:"626864",tuff_bricks:"62675f",red_terracotta:"8f3d2f",brown_terracotta:"4d3324",white_terracotta:"d2b2a1",packed_mud:"8e6b50",smooth_sandstone:"e0d6aa",cut_sandstone:"dacfa0",birch_log:"d8d7d2",jungle_log:"554419",acacia_log:"676157",dark_oak_log:"3c2f1a",cherry_log:"371f2b",stripped_cherry_log:"d79299",stripped_jungle_log:"ab8555",stripped_acacia_log:"b0603c",stripped_mangrove_log:"783730",spruce_leaves:"3f6340",azalea_leaves:"5a7431",jungle_leaves:"4d8a24",lime_carpet:"70b919",composter:"704a20",smoker:"6b6a67",furnace:"6e6e6e",anvil:"484848",coarse_dirt:"77553b",podzol:"7d5b3e",redstone_lamp:"ffcf87",moss_block:"596d2d",farmland:"815535",water_cauldron:"4a494a",calcite:"dfe0dc",quartz_block:"ebe5de",quartz_pillar:"ebe6e0",scaffolding:"aa844a"},Rg=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|trapdoor|door|pressure_plate|button|sign|wood)$/,"");if(e!==i)return[e,e+"s",e+"_planks",e+"_log",e+"_block"].find(t=>Jl[t])},Ti=i=>"#"+(Jl[i]||Jl[Rg(i)]||(/glass|ice|water/.test(i)?"7eceeb":/oak|spruce|wood|planks/.test(i)?"ae8050":/leaves|grass/.test(i)?"78ac61":/quartz|white/.test(i)?"f2f2ed":"869aaa")),Cg=(i,e)=>"rgb("+[1,3,5].map(t=>Math.round(parseInt(i.slice(t,t+2),16)*e)).join(",")+")",ur=(i,e,t)=>i*16384+e*128+t;function Tu(i,e){let t=i.getContext("2d"),n,s=!1,r=-.33,a=.44,l=1,h=0,o=0,c,p=[],f=!1,d=()=>{f||(f=!0,requestAnimationFrame(()=>{f=!1,S()}))};function g(){r=-.33,a=.44,l=1,h=o=0,d()}function S(){if(!n)return;let{cells:M,W:R,H:A,D:P,focus:x,mark:u,chosen:v}=n,T=Ai(M,x),w=Math.min(2,devicePixelRatio),I=i.clientWidth,U=i.clientHeight;i.width=I*w,i.height=U*w,t.scale(w,w);let L=s?1:Math.cos(r),O=s?0:Math.sin(r),F=s?1:Math.sin(a),q=s?0:Math.cos(a),B=Math.abs(R*L)+Math.abs(P*O),$=Math.abs(R*O)+Math.abs(P*L),V=Math.min(I/(B+4),U/($*F+A*q+4.7))*l,z=(j,Te,re)=>{let te=Math.max(R,A,P)*2.4,ue=s?1:te/Math.max(te*.25,te-(j-R/2)*O*q+(re-P/2)*L*q-(Te-A/2)*F);return[I/2+h+V*ue*((j-R/2)*L+(re-P/2)*O),U/2+o+V*ue*((j-R/2)*O*F-(re-P/2)*L*F-(Te-A/2)*q)]};function le(j,Te,re,te=.6){t.beginPath(),t.moveTo(...j[0]);for(let ue=1;ue<j.length;ue++)t.lineTo(...j[ue]);t.closePath(),Te&&(t.fillStyle=Te,t.fill()),re&&(t.lineWidth=te,t.strokeStyle=re,t.stroke())}for(let j=-40;j<=Math.max(R,P)+40;j++){let Te=j%5?"#91b6d015":"#9cbfdd29";le([z(j,0,-45),z(j,0,P+45)],null,Te),le([z(-45,0,j),z(R+45,0,j)],null,Te)}le([z(0,0,0),z(R,0,0),z(R,0,P),z(0,0,P)],"#0a141b80","#73c8b899",1);let be=z(R/2,0,-1.25);t.font="bold 11px Segoe UI, sans-serif",t.textAlign="center",t.fillStyle="#85e8d2",t.fillText("\u25B2  \uC815\uBA74",...be);let Le=new Map(M.map(j=>[ur(...j),j])),Z=j=>j&&!/glass|water|slab|stairs|wall|fence|door|carpet|lantern$|flower/.test(j[3]),ce=j=>-j[0]*O*q+j[2]*L*q-j[1]*F,pe=M.map(j=>[ce(j),j]).sort((j,Te)=>Te[0]-j[0]);p=[];let me=[];for(let[,j]of pe){let je=function(Ze,at){le(Ze,Cg(dt,at),ze||Ke?"#45ffcc":ke?"#b8eafa91":"#18263744",ze?1.8:.55),(!x||Ke||ze)&&p.push([Ze,j]),ze&&me.push(Ze)},Fe=function(Ze,at,Je,C,Re,de){let ve=Te+Ze,H=Te+C,Ve=re+at,Ae=re+Re,Ce=te+Je,E=te+de,b=O>0?H:ve,k=L>0?Ce:E;s||(je([z(b,Ve,Ce),z(b,Ve,E),z(b,Ae,E),z(b,Ae,Ce)],.69),je([z(ve,Ve,k),z(H,Ve,k),z(H,Ae,k),z(ve,Ae,k)],.86)),je([z(ve,Ae,Ce),z(H,Ae,Ce),z(H,Ae,E),z(ve,Ae,E)],1)},[Te,re,te,ue,ye,,Ie]=j,ze=v&&Te===v[0]&&re===v[1]&&te===v[2],ke=/glass|water/.test(ue);if(!s&&!ze&&Z(j)&&Z(Le.get(ur(Te,re+1,te)))&&Z(Le.get(ur(Te+Math.sign(O),re,te)))&&Z(Le.get(ur(Te,re,te-Math.sign(L)))))continue;let dt=ze?"#67ffca":u&&Ie==="guess"?"#ef994c":Ti(ue),Ke=x&&T(j);if(t.globalAlpha=x&&!Ke&&!ze?.105:s||ze?1:ke?ue==="water"?.69:.46:1,s){Fe(0,0,0,1,1,1);let[Ze,at]=z(Te+.5,re,te+.5),Je=String($l(j,R,P)),C=Zl(j),Re=Math.min(15,Math.max(5,V*.32));t.fillStyle=parseInt(dt.slice(1,3),16)+parseInt(dt.slice(3,5),16)+parseInt(dt.slice(5),16)>435?"#0b1924":"#fff",t.font="bold "+Re+"px Arial,sans-serif";let de=C.arrow+(C.half?{top:"\u4E0A",bottom:"\u4E0B",double:"=",upper:"\u4E0A",lower:"\u4E0B"}[C.half]:"");t.fillText(Je,Ze,at+(de?-.09:.12)*V,V*.92),de&&(t.font="bold "+Math.min(22,V*.44)+"px Arial,sans-serif",t.fillText(de,Ze,at+V*.36,V*.9))}else if(ue.endsWith("_slab")&&ye!=="double")Fe(0,ye==="top"?.5:0,0,1,ye==="top"?1:.5,1);else if(ue.endsWith("_stairs")){let Ze=ye.includes("top"),at=ye.split("+")[0];Fe(0,Ze?.5:0,0,1,Ze?1:.5,1),Fe(at==="right"?.5:0,Ze?0:.5,at==="back"?.5:0,at==="left"?.5:1,Ze?.5:1,at==="front"?.5:1)}else if(/pane|door/.test(ue)){let Ze=ye.includes("left")||ye.includes("right")||!ye&&[1,-1].some(at=>Le.get(ur(Te,re,te+at))?.[3]===ue);ue.endsWith("trapdoor")&&!ye.includes("open")?Fe(0,.84,0,1,1,1):Ze?Fe(.42,0,0,.58,1,1):Fe(0,0,.42,1,1,.58)}else ue.endsWith("carpet")?Fe(0,0,0,1,.08,1):ue.endsWith("wall")?Fe(.1,0,.1,.9,1,.9):ue.endsWith("_fence")?Fe(.3,0,.3,.7,1,.7):["lantern","flower_pot","azure_bluet"].includes(ue)?Fe(.26,ue==="lantern"?.4:0,.26,.74,ue==="lantern"?1:.5,.74):Fe(0,0,0,1,1,1)}t.globalAlpha=1;for(let j of me)le(j,null,"#39ffd5",1.7)}function _(M,R){for(let A=p.length-1;A>=0;A--){let[P,x]=p[A],u=!1;for(let v=0,T=P.length-1;v<P.length;T=v++){let[w,I]=P[v],[U,L]=P[T];I>R!=L>R&&M<(U-w)*(R-I)/(L-I)+w&&(u=!u)}if(u)return e(x)}e(null)}i.onpointerdown=M=>{i.setPointerCapture(M.pointerId),c=[M.clientX,M.clientY,r,a,h,o,M.shiftKey||s||M.button===2]},i.onpointermove=M=>{if(!c)return;let R=M.clientX-c[0],A=M.clientY-c[1];c[6]?(h=c[4]+R,o=c[5]+A):(r=c[2]+R*.009,a=Math.max(.08,Math.min(1.52,c[3]-A*.008))),d()},i.oncontextmenu=M=>M.preventDefault(),i.onpointerup=M=>{c&&Math.hypot(M.clientX-c[0],M.clientY-c[1])<4&&_(M.offsetX,M.offsetY),c=null},i.onpointercancel=()=>c=null;let m=M=>{l=Math.max(.4,Math.min(12,l*M)),d()};return i.onwheel=M=>{M.preventDefault(),m(M.deltaY<0?1.12:1/1.12)},new ResizeObserver(d).observe(i),{set:M=>{n=M,s=M.flat,d()},reset:g,scale:m}}var Ig=["black","red","green","brown","blue","purple","cyan","light_gray","gray","pink","lime","yellow","light_blue","magenta","orange","white"],Kl={white:[249,255,254],light_gray:[157,157,151],gray:[71,79,82],black:[29,29,33],brown:[131,84,50],red:[176,46,38],orange:[249,128,29],yellow:[254,216,61],lime:[128,199,31],green:[94,124,22],cyan:[22,156,156],light_blue:[58,179,218],blue:[60,68,170],purple:[137,50,184],magenta:[199,78,189],pink:[243,139,170]},Pg={bs:["\uC544\uB798 \uB760"],ts:["\uC704 \uB760"],ls:["\uC67C\uCABD \uB760"],rs:["\uC624\uB978\uCABD \uB760"],cs:["\uAC00\uC6B4\uB370 \uC138\uB85C\uB760"],ms:["\uAC00\uC6B4\uB370 \uAC00\uB85C\uB760"],drs:["\uB0B4\uB824\uAC00\uB294 \uBE57\uAE08"],dls:["\uC62C\uB77C\uAC00\uB294 \uBE57\uAE08"],ss:["\uAC00\uB294 \uC138\uB85C\uC904"],cr:["\uC5D1\uC2A4\uC790"],sc:["\uC2ED\uC790"],ld:["\uC67C\uCABD \uC704 \uB300\uAC01"],rud:["\uC624\uB978\uCABD \uC704 \uB300\uAC01"],lud:["\uC67C\uCABD \uC544\uB798 \uB300\uAC01"],rd:["\uC624\uB978\uCABD \uC544\uB798 \uB300\uAC01"],vh:["\uC67C\uCABD \uC808\uBC18"],vhr:["\uC624\uB978\uCABD \uC808\uBC18"],hh:["\uC704 \uC808\uBC18"],hhb:["\uC544\uB798 \uC808\uBC18"],bl:["\uC67C\uCABD \uC544\uB798 \uB124\uBAA8"],br:["\uC624\uB978\uCABD \uC544\uB798 \uB124\uBAA8"],tl:["\uC67C\uCABD \uC704 \uB124\uBAA8"],tr:["\uC624\uB978\uCABD \uC704 \uB124\uBAA8"],bt:["\uC544\uB798 \uC138\uBAA8"],tt:["\uC704 \uC138\uBAA8"],bts:["\uC544\uB798 \uD1B1\uB2C8"],tts:["\uC704 \uD1B1\uB2C8"],mc:["\uAC00\uC6B4\uB370 \uC6D0"],mr:["\uAC00\uC6B4\uB370 \uB9C8\uB984\uBAA8"],bo:["\uD14C\uB450\uB9AC"],gra:["\uC704\uBD80\uD130 \uBC88\uC9D0"],gru:["\uC544\uB798\uBD80\uD130 \uBC88\uC9D0"],cbo:["\uBB3C\uACB0 \uD14C\uB450\uB9AC","bordure_indented_banner_pattern"],bri:["\uBCBD\uB3CC","field_masoned_banner_pattern"],cre:["\uD06C\uB9AC\uD37C","creeper_banner_pattern"],sku:["\uD574\uACE8","skull_banner_pattern"],flo:["\uAF43","flower_banner_pattern"],moj:["\uBAA8\uC7A5","mojang_banner_pattern"],glb:["\uC9C0\uAD6C","globe_banner_pattern"],pig:["\uB3FC\uC9C0\uCF54","piglin_banner_pattern"],flw:["\uD750\uB984","flow_banner_pattern"],gus:["\uB3CC\uD48D","guster_banner_pattern"]},Au={shoji:"ss_white+ms_brown",moon:"ss_light_gray+bri_black+cbo_white+bo_black+ms_black",lamp:"ss_orange+bri_red+cbo_yellow+bo_red+gra_orange+mc_yellow"},Lg=6,Dg=RegExp("^("+Object.keys(Pg).join("|")+")_("+Ig.join("|")+")$");function dr(i=""){let e=[];for(let t of String(i).split("+")){let n=/^art_(\w+)$/.exec(t),s=n&&Object.hasOwn(Au,n[1])?Au[n[1]].split("+"):[t];for(let r of s){let a=Dg.exec(r);a&&e.push([a[1],a[2]])}}return e.slice(0,Lg)}var Bt=.75,yo=(i,e,t)=>i<e||i>t?0:i===e||i===t?Bt:1,Ng=[9,7,6,6,4,4,2,1,1,0,0,1,1,2,4,4,2,1,1,0],Ug=[0,2,3,4,4,5];function Zt(i,e,t){let n=Math.min(e,19-e),s=Math.min(t,39-t),r=t>>1;switch(i){case"ss":return[0,Bt,1,Bt,0][e%5];case"ms":return yo(t,17,22);case"cs":return yo(e,7,12);case"ls":return e<6?1:e===6?Bt:0;case"rs":return Zt("ls",19-e,t);case"ts":return t<13?1:t===13?Bt:0;case"bs":return Zt("ts",e,39-t);case"bo":return n<2||s<2?1:n===2||s===2?Bt:0;case"sc":return Math.max(yo(e,8,11),yo(t,18,21));case"vh":return e<10?1:e===10?.5:0;case"vhr":return Zt("vh",19-e,t);case"hh":return t<20?1:t===20?.5:0;case"hhb":return Zt("hh",e,39-t);case"tl":return e>9||t>13?0:e===9||t===13?Bt:1;case"tr":return Zt("tl",19-e,t);case"bl":return Zt("tl",e,39-t);case"br":return Zt("tl",19-e,39-t);case"ld":return e<19-r?1:e===19-r?Bt:0;case"rud":return Zt("ld",19-e,t);case"lud":return Zt("ld",e,39-t);case"rd":return Zt("ld",19-e,39-t);case"drs":{let a=e-r;return a===3||a===-3?Bt:Math.abs(a)<3?1:0}case"dls":return Zt("drs",19-e,t);case"cr":{let a=l=>l===2||l===-2?Bt:Math.abs(l)<2?1:0;return Math.max(a(e-r),a(19-e-r))}case"bt":{if(t<20)return 0;let a=9-(t-19>>1);return t===39||n>a?1:n===a?Bt:0}case"tt":return Zt("bt",e,39-t);case"bts":{let a=39-t,l=e%7,h=[-1,-1,0,0,1,1,2][a];if(a>6)return 0;if(a<2)return a===1&&l===6?0:1;let o=Math.min(l,5-l);return l===6||o<h?0:o===h?Bt:1}case"tts":return Zt("bts",e,39-t);case"mc":{let a=t<20?t-14:25-t;if(a<0)return 0;let l=9-Ug[a];return n<l?0:n===l||a===0?Bt:1}case"mr":{if(s<8)return 0;let a=9-(s-7>>1);return n<a?0:n===a?Bt:1}case"gra":return 1-t/39;case"gru":return t/39;case"cbo":{let a=Ng[s];return n<a?1:n===a||n===a+1&&/^(1|4|6|13|16)$/.test(s)?Bt:0}case"bri":{let a=t%4;if(a===3)return 0;let l=(e+(t%8>3?3:0))%6;return l===5?0:a===2||a===1&&l===4?Bt:1}}return 0}var jl=new Map;function Eu(i,e){let t=i+"|"+e.map(r=>r.join("_")).join("+");if(jl.has(t))return jl.get(t);let n=new Uint8Array(800*4),s=Kl[i]||Kl.white;for(let r=0;r<40;r++)for(let a=0;a<20;a++){let l=[...s];for(let[o,c]of e){let p=Zt(o,a,r),f=Kl[c];if(p)for(let d=0;d<3;d++)l[d]+=(f[d]-l[d])*p}let h=(r*20+a)*4;n.set([l[0]+.5,l[1]+.5,l[2]+.5,255],h)}return jl.set(t,n),n}var Ru={left:[-1,0,0],right:[1,0,0],d:[0,-1,0],u:[0,1,0],front:[0,0,-1],back:[0,0,1]},Cu=["left","right","d","u","front","back"],zt={front:"back",back:"front",left:"right",right:"left",u:"d",d:"u"},ri={back:"left",left:"front",front:"right",right:"back"},Fg=/(_slab|_stairs|_wall|_fence|_fence_gate|_trapdoor|_door|_pane|_carpet|_button|_pressure_plate|_sign|_banner|_candle|_bed|_head|_skull|_leaves|_coral|_coral_fan|_sapling|_tulip|_shelf)$|^(iron_bars|water|lava|lantern|soul_lantern|torch|wall_torch|soul_torch|redstone_torch|candle|chain|iron_chain|campfire|soul_campfire|lectern|flower_pot|ladder|vine|hopper|cauldron|water_cauldron|chest|ender_chest|decorated_pot|bamboo|dirt_path|farmland|composter|bell|grindstone|anvil|stonecutter|brewing_stand|lever|lightning_rod|end_rod|cobweb|scaffolding|item_frame|glow_item_frame|cake|sea_pickle|turtle_egg|lily_pad|snow|glow_lichen|hanging_roots|spore_blossom|pointed_dripstone|big_dripleaf|azalea|flowering_azalea|moss_carpet|pink_petals|leaf_litter|sugar_cane|tripwire_hook|armor_stand|painting|player_head|conduit|beacon|enchanting_table|cactus|rail|air|barrier|redstone_wire|repeater|comparator|piston|sticky_piston)$/,Pu=(i,e)=>/_slab$/.test(i)?e.includes("double"):!Fg.test(i)&&!Xn(i)&&!/glass$/.test(i),Iu=(i,e)=>Pu(i,e)||/glass$/.test(i);function fr(i,{turn:e=0}={}){let t=new Map(i.map(r=>[r[0]*65536+r[1]*256+r[2],r])),n=(r,a,l)=>t.get(r*65536+a*256+l),s=[];for(let r of i){let d=function(x,u,v,T,w,I,U=f,L={}){let O=typeof U=="string"?()=>U:Le=>U[Le],F=x/16,q=u/16,B=v/16,$=T/16,V=w/16,z=I/16,le={front:[[F,V,B,F,q,B,$,q,B,$,V,B],x,16-w,T,16-u],back:[[$,V,z,$,q,z,F,q,z,F,V,z],16-T,16-w,16-x,16-u],left:[[F,V,z,F,q,z,F,q,B,F,V,B],16-I,16-w,16-v,16-u],right:[[$,V,B,$,q,B,$,q,z,$,V,z],v,16-w,I,16-u],u:[[F,V,z,F,V,B,$,V,B,$,V,z],x,16-I,T,16-v],d:[[F,q,B,F,q,z,$,q,z,$,q,B],x,v,T,I]},be={left:x<=0,right:T>=16,d:u<=0,u:w>=16,front:v<=0,back:I>=16};for(let Le of Cu){if(L.only&&!L.only.includes(Le))continue;let Z=O(Le);if(!Z)continue;if(be[Le]&&!L.keep){let ye=p(Le);if(ye&&(Pu(ye[3],ye[4])||ye[3]===o&&/glass$|^water$/.test(o)))continue}let[ce,...pe]=le[Le],[me,j,Te,re]=L.uv?.[Le]||L.uv?.all||pe,te=[me,j,me,re,Te,re,Te,j],ue=L.rot?.[Le]||0;(Le==="u"||Le==="d")&&!L.uv&&!L.rot&&(ue=Le==="u"?e:(4-e)%4);for(let ye=0;ye<ue;ye++)te=te.map((Ie,ze)=>ze%2?16-te[ze-1]:te[ze+1]);L.flip&&(te=te.map((ye,Ie)=>Ie%2?ye:16-ye)),s.push([Z,g(ce,L.tilt),te.map(ye=>ye/16),hi(Z),Le,r])}},g=function(x,u){let v=x.slice();if(u){let[T,w,I,U,L]=u,O=Math.sin(w*Math.PI/180),F=Math.cos(w*Math.PI/180);for(let q=0;q<12;q+=3){let B=v[q]-I/16,$=v[q+1]-U/16,V=v[q+2]-L/16,[z,le,be]=T==="x"?[B,$*F-V*O,$*O+V*F]:T==="z"?[B*F-$*O,B*O+$*F,V]:[B*F+V*O,$,V*F-B*O];v[q]=z+I/16,v[q+1]=le+U/16,v[q+2]=be+L/16}}for(let T=0;T<12;T+=3)v[T]+=a,v[T+1]+=l,v[T+2]+=h;return v},[a,l,h,o,c]=r,p=(x,u=0)=>{let[v,T,w]=Ru[x];return n(a+v,l+T+u,h+w)},f=gr(o,c),S=(x,u,v=[0,0,0,1,1,1,1,0])=>s.push([u,g(x.map(T=>T/16)),v,hi(u),"x",r]),_=(x,u=0,v=16,T=7.2)=>{let w=8-T,I=8+T;S([w,v,w,w,u,w,I,u,I,I,v,I],x),S([w,v,I,w,u,I,I,u,w,I,v,w],x)},m=(x,u,v,T,w,I,U,L,O)=>{let F={front:[u,T,w,U],back:[16-w,16-U,16-u,16-T],left:[T,16-w,U,16-u],right:[16-U,u,16-T,w]}[x];d(F[0],v,F[1],F[2],I,F[3],L,O)},M=Ct(c),R=/(^|\+)top/.test(c),A=(x,u)=>x?Iu(x[3],x[4])?!/^(melon|pumpkin|carved_pumpkin|jack_o_lantern|barrier)$/.test(x[3]):/_stairs$/.test(x[3])?Ct(x[4])===zt[u]:!1:!1,P=(x,u)=>/_fence_gate$/.test(x[3])&&/left|right/.test(Ct(x[4])||"front")!==/left|right/.test(u);if(/_slab$/.test(o))c.includes("double")?d(0,0,0,16,16,16):d(0,R?8:0,0,16,R?16:8,16);else if(/_stairs$/.test(o)){let x=M||"back",u=z=>/(^|\+)top/.test(z[4])===R,v=z=>z&&/_stairs$/.test(z[3])&&u(z),T=z=>{let le=p(z);return!v(le)||Ct(le[4])!==x},w="straight",I="",U=p(x),L=p(zt[x]),O=z=>/left|right/.test(Ct(z[4]))!==/left|right/.test(x);v(U)&&O(U)&&T(zt[Ct(U[4])])?(w="outer",I=Ct(U[4])):v(L)&&O(L)&&T(Ct(L[4]))&&(w="inner",I=Ct(L[4]));let F=R?0:8,q=R?8:16,B=z=>({left:[0,0,8,16],right:[8,0,16,16],front:[0,0,16,8],back:[0,8,16,16]})[z],$=(z,le)=>[Math.max(z[0],le[0]),Math.max(z[1],le[1]),Math.min(z[2],le[2]),Math.min(z[3],le[3])];d(0,R?8:0,0,16,R?16:8,16);let V=z=>d(z[0],F,z[1],z[2],q,z[3]);w==="outer"?V($(B(x),B(I))):(V(B(x)),w==="inner"&&V($(B(zt[x]),B(I))))}else if(/_fence$/.test(o)){if(d(6,0,6,10,16,10),!/(^|\+)post/.test(c))for(let x of["front","back","left","right"]){let u=p(x);if(!(!u||!(/_fence$/.test(u[3])&&/nether/.test(u[3])===/nether/.test(o)||P(u,x)||A(u,x))))for(let[v,T]of[[6,9],[12,15]])m(x,7,v,0,9,T,6)}}else if(/_fence_gate$/.test(o)){let x=M||"front",u=/(^|\+)open/.test(c),v=[p(ri[x]),p(zt[ri[x]])].some(w=>w&&/_wall$/.test(w[3]))?-3:0,T=(w,I,U,L,O,F)=>m(x,w,I+v,U,L,O+v,F,f,{keep:1});if(T(0,5,7,2,16,9),T(14,5,7,16,16,9),u)for(let w of[0,14])T(w,6,13,w+2,15,15),T(w,6,9,w+2,9,13),T(w,12,9,w+2,15,13);else{T(6,6,7,10,15,9);for(let w of[2,10])T(w,6,7,w+4,9,9),T(w,12,7,w+4,15,9)}}else if(/_wall$/.test(o)){let x=["front","back","left","right"].filter(w=>{let I=p(w);return I&&(/_wall$|_pane$|^iron_bars$/.test(I[3])||P(I,w)||A(I,w))}),u=p("u"),v=x.length===2&&zt[x[0]]===x[1],T=u&&Iu(u[3],u[4]);(!v||u&&!T&&!/_wall$/.test(u[3]))&&d(4,0,4,12,16,12);for(let w of x)m(w,5,0,0,11,T||u&&/_wall$/.test(u[3])?16:14,v?8:5)}else if(/_pane$/.test(o)||o==="iron_bars"){let x=o==="iron_bars"?"iron_bars":o==="glass_pane"?"glass":"glass_"+o.replace("_stained_glass_pane","").replace("light_gray","silver"),u=o==="iron_bars"?"iron_bars":o==="glass_pane"?"glass_pane_top":"glass_pane_top_"+o.replace("_stained_glass_pane","").replace("light_gray","silver"),v=["front","back","left","right"].filter(I=>{let U=p(I);return U&&(/_pane$|_wall$|^iron_bars$/.test(U[3])||A(U,I))}),T=I=>p(I)?.[3]===o,w=(I,U,L)=>{let O=/left|right/.test(I);m(I,7,0,U,9,16,L,x,{only:O?["front","back"]:["left","right"],keep:1}),m(I,7,0,U,9,16,L,u,{only:["u","d"].filter(q=>!T(q)),uv:{all:[7,0,9,16]},keep:1})};if(!v.length)d(7,0,7,9,16,9,u,{uv:{all:[7,0,9,16]}});else{for(let I of v)w(I,0,v.includes(zt[I])?8:9);v.length===1&&m(v[0],7,0,7,9,16,9,u,{only:[zt[v[0]]],uv:{all:[7,0,9,16]},keep:1})}}else if(/trapdoor$/.test(o)){let x=M||"front",u={u:{front:0,left:3,back:2,right:1}[x],d:{front:0,left:1,back:2,right:3}[x]};/(^|\+)open/.test(c)?m(x,0,0,13,16,16,16):d(0,R?13:0,0,16,R?16:3,16,f,{rot:u,uv:{front:[0,0,16,3],back:[0,0,16,3],left:[0,0,16,3],right:[0,0,16,3]}})}else if(/_door$/.test(o)){let x=M||"front",u=c.includes("hinge_right");/(^|\+)open/.test(c)&&(x=u?ri[x]:zt[ri[x]]),m(x,0,0,0,16,16,3,f,{keep:1,flip:u})}else if(/_leaves$/.test(o))d(0,0,0,16,16,16);else if(/_carpet$/.test(o))d(0,0,0,16,1,16);else if(o==="snow")d(0,0,0,16,2,16);else if(o==="water")d(0,0,0,16,p("u")?.[3]==="water"?16:14,16,f,{only:p("u")?.[3]==="water"?["front","back","left","right"]:void 0});else if(o==="dirt_path"||o==="farmland")d(0,0,0,16,15,16);else if(/_pressure_plate$/.test(o))d(1,0,1,15,1,15);else if(/_button$/.test(o))M?m(M,5,6,14,11,10,16):R?d(5,14,6,11,16,10):d(5,0,6,11,2,10);else if(/_banner$/.test(o)){let x="banner:"+o.replace("_banner",""),u=dr(c),v=!/standing/.test(c),T=n(a,l-1,h);if(u.length){let w="cloth:"+o.replace("_banner","")+"|"+u.map(U=>U.join("_")).join("+"),I=T&&/_banner$/.test(T[3])&&Ct(T[4])===Ct(c)?-3:-14;v?m(M||"front",1.35,I,14.7,14.65,13,15.3,w,{uv:{all:[0,0,16,(13-I)/27*16]},keep:1}):(d(7.4,0,7.4,8.6,28,8.6,"planks_oak"),m(M||"front",1.35,1.5,6.7,14.65,28.5,7.3,w,{uv:{all:[0,0,16,16]},keep:1}))}else/standing/.test(c)?(d(7.4,0,7.4,8.6,28,8.6,"planks_oak"),m(M||"front",1.35,1.5,6.7,14.65,28.5,7.3,x,{uv:{all:[0,0,16,16]},keep:1})):m(M||"front",1.35,-14,14.7,14.65,13,15.3,x,{uv:{all:[0,0,16,16]},keep:1})}else if(/_sign$/.test(o)){let x="planks_"+(o.startsWith("spruce")?"spruce":o.startsWith("dark_oak")?"big_oak":o.split("_")[0]);/hanging/.test(o)?(m(M||"front",1,0,7,15,10,9,x),m(M||"front",3,10,7.9,4,16,8.1,"chain2"),m(M||"front",12,10,7.9,13,16,8.1,"chain2")):/standing/.test(c)?(d(7.3,0,7.3,8.7,9,8.7,x),m(M||"front",0,9,7.3,16,17,8.7,x,{keep:1})):m(M||"front",0,4.5,14.3,16,12.5,15.7,x,{keep:1})}else if(/lantern$/.test(o)&&!/jack|sea/.test(o)){let x=/hanging/.test(c)?1:0,u=[0,2,6,9],v=[1,0,5,2];d(5,x,5,11,x+7,11,o,{uv:{front:u,back:u,left:u,right:u,u:[0,9,6,15],d:[0,9,6,15]},keep:1}),d(6,x+7,6,10,x+9,10,o,{uv:{front:v,back:v,left:v,right:v,u:[1,10,5,14],d:[1,10,5,14]}});let T=1.06,w=(I,U,L,O)=>{S([8-T,U,8-T,8-T,I,8-T,8+T,I,8+T,8+T,U,8+T],o,[11/16,L,11/16,O,14/16,O,14/16,L]),S([8-T,U,8+T,8-T,I,8+T,8+T,I,8-T,8+T,U,8-T],o,[11/16,L,11/16,O,14/16,O,14/16,L])};x?w(10,16,6/16,12/16):w(9,11,10/16,12/16)}else if(/chain$/.test(o)){let x=gs(c),u=1.06,v=[[0,3],[3,6]];for(let[T,w]of[[0,1],[1,-1]]){let[I,U]=v[T].map(O=>O/16),L=[8-u,16,8-u*w,8-u,0,8-u*w,8+u,0,8+u*w,8+u,16,8+u*w];S(x==="y"?L:L.map((O,F)=>x==="x"?L[[1,0,2][F%3]+F-F%3]:L[[0,2,1][F%3]+F-F%3]),"chain2",[I,0,I,1,U,1,U,0])}}else if(/campfire$/.test(o)){let x=M||"front",u="campfire_log",v=/unlit/.test(c)?u:"campfire_log_lit",T=[0,0,16,4],w=[0,4,4,8],I={front:w,back:w,left:T,right:T,u:T,d:T},U={front:T,back:T,left:w,right:w,u:T,d:T};d(1,0,0,5,4,16,u,{uv:I,rot:{u:1,d:1}}),d(11,0,0,15,4,16,u,{uv:I,rot:{u:1,d:1}}),d(0,3,11,16,7,15,v,{uv:U}),d(0,3,1,16,7,5,v,{uv:U}),d(5,0,0,11,1,16,v,{uv:{all:[0,8,6,16]}}),/unlit/.test(c)||_("campfire",1,17,5.6)}else if(/torch$/.test(o)){let x=o==="soul_torch"?"soul_torch":/redstone/.test(o)?"redstone_torch_on":"torch_on",u={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,14,9,16]};if(!M)d(7,0,7,9,10,9,x,{uv:u});else{let[,,v]=[0,0,{left:1,right:-1,front:1,back:-1}[M]],T=/left|right/.test(M)?"z":"x",[w,I]=T==="z"?[8+8*v,8]:[8,8+8*v];d(w-1,3.5,I-1,w+1,13.5,I+1,x,{uv:u,keep:1,tilt:[T,T==="z"?22.5*v:-22.5*v,w,3.5,I]})}}else if(/candle$/.test(o)){let x=+(c.match(/\d/)||[1])[0],u=o+(/unlit/.test(c)?"":"_lit"),v=[[[7,7,6]],[[5,7,5],[9,6,6]],[[7,9,3],[5,6,5],[8,5,6]],[[5,5,3],[8,5,5],[5,8,5],[8,8,6]]][Math.min(4,x)-1];for(let[T,w,I]of v)d(T,0,w,T+2,I,w+2,u,{uv:{front:[0,8,2,8+I],back:[0,8,2,8+I],left:[0,8,2,8+I],right:[0,8,2,8+I],u:[0,6,2,8],d:[0,6,2,8]}})}else if(o==="lectern"){let x=M||"front";d(0,0,0,16,2,16,{u:"lectern_base",d:"planks_oak",front:"lectern_base",back:"lectern_base",left:"lectern_base",right:"lectern_base"},{uv:{front:[0,14,16,16],back:[0,14,16,16],left:[0,14,16,16],right:[0,14,16,16]}}),m(x,4,2,4,12,15,12,{[x]:"lectern_front",[zt[x]]:"lectern_front",[ri[x]]:"lectern_sides",[zt[ri[x]]]:"lectern_sides"},{uv:{[x]:[0,0,8,13],[zt[x]]:[8,3,16,16],[ri[x]]:[2,8,15,16],[zt[ri[x]]]:[2,8,15,16]},rot:{}});let u=/left|right/.test(x)?"z":"x",v={front:22.5,back:-22.5,left:-22.5,right:22.5}[x]*-1;m(x,0,12,3,16,16,16,{u:"lectern_top",d:"planks_oak",front:"lectern_sides",back:"lectern_sides",left:"lectern_sides",right:"lectern_sides"},{keep:1,uv:{front:[0,0,16,4],back:[0,0,16,4],left:[0,4,13,8],right:[0,4,13,8],u:[0,1,16,14],d:[0,0,16,13]},rot:{u:{front:0,left:3,back:2,right:1}[x]},tilt:[u,v,8,14,8]})}else if(o==="flower_pot"){d(5,0,5,11,6,11,"flower_pot"),d(6,3.9,6,10,4,10,"dirt",{only:["u"]});let x=c.replace(/^potted_/,"");if(x){let u=Xn(x)||Xn(x+"_sapling");x==="cactus"?d(6,4,6,10,16,10,"cactus_side"):x==="bamboo"?(d(7,0,7,9,16,9,"bamboo_stem",{uv:{all:[0,0,2,16]}}),_("bamboo_singleleaf",2,16)):/azalea/.test(x)?(_((/flowering/.test(x),"azalea_plant"),4,16,6),d(4,8,4,12,15,12,/flowering/.test(x)?"flowering_azalea_side":"azalea_side")):u&&_(Array.isArray(u)?u[0]:u,4,20)}}else if(o==="bamboo")d(6.5,0,6.5,9.5,16,9.5,"bamboo_stem",{uv:{all:[0,0,3,16],u:[13,0,16,3],d:[13,0,16,3]}}),(/leaf|large/.test(c)||!p("u"))&&_("bamboo_leaf");else if(/^(flowering_)?azalea$/.test(o))_("azalea_plant",0,16,6),d(0,5,0,16,16,16,{u:o==="azalea"?"azalea_top":"flowering_azalea_top",front:o+"_side",back:o+"_side",left:o+"_side",right:o+"_side"},{keep:1});else if(o==="pink_petals")d(0,0,0,16,.4,16,"pink_petals",{only:["u"],uv:{u:[0,0,16,16]}});else if(o==="ladder")m(M||"front",0,0,15.2,16,16,15.3,"ladder",{keep:1,only:["front","back","left","right"].filter(x=>x===(M||"front")||x===zt[M||"front"])});else if(o==="vine")for(let x of c.split("+").filter(u=>Ru[u]))m(x,0,0,.8,16,16,.9,"vine",{keep:1,only:[x,zt[x]]});else if(Xn(o)){let x=Xn(o);Array.isArray(x)?(_(x[0]),p("u")?.[3]!==o&&!/upper/.test(c)?_(x[1],16,32):/upper/.test(c)&&(s.length-=2,_(x[1]))):_(x)}else if(o==="hopper")d(0,10,0,16,16,16,{u:"hopper_top",d:"hopper_outside",front:"hopper_outside",back:"hopper_outside",left:"hopper_outside",right:"hopper_outside"},{keep:1}),d(4,4,4,12,10,12,"hopper_outside"),M?m(M,6,4,0,10,8,4,"hopper_outside"):d(6,0,6,10,4,10,"hopper_outside");else if(/chest$/.test(o)){let x=M||"front",u=vs(o,c,(v,T)=>n(a+v,l,h+T));if(u){let v=u==="left"?0:1,T=u==="right"?16:15,w=u==="front"?0:1,I=u==="back"?16:15,U=[1,2,15,16];if(d(v,0,w,T,14,I,{u:"chest_top",d:"chest_top",front:"chest_side",back:"chest_side",left:"chest_side",right:"chest_side"},{keep:1,only:Cu.filter(L=>L!==u),uv:{front:U,back:U,left:U,right:U,u:[1,1,15,15],d:[1,1,15,15]}}),/left|right/.test(u)){let L=x==="front"?[0,1]:[15,16];d(u==="right"?15:0,7,L[0],u==="right"?16:1,11,L[1],"iron_block",{keep:1})}else{let L=x==="left"?[0,1]:[15,16];d(L[0],7,u==="back"?15:0,L[1],11,u==="back"?16:1,"iron_block",{keep:1})}continue}d(1,0,1,15,14,15,{u:"chest_top",d:"chest_top",front:"chest_side",back:"chest_side",left:"chest_side",right:"chest_side",[x]:"chest_front"},{keep:1}),m(x,7,7,0,9,11,1,"iron_block")}else if(o==="decorated_pot")d(1,0,1,15,16,15,"decorated_pot_side",{keep:1,uv:{all:[0,0,16,16],u:[0,0,14,14],d:[0,0,14,14]}}),d(5,16,5,11,17,11,"hardened_clay"),d(4,17,4,12,20,12,"hardened_clay");else if(/^(water_)?cauldron$/.test(o)){d(0,3,0,16,16,16,f,{keep:1});for(let[x,u]of[[0,0],[12,0],[0,12],[12,12]])d(x,0,u,x+4,3,u+4,"cauldron_side");o!=="cauldron"&&d(2,14,2,14,15.9,14,"water_still_grey",{only:["u"]})}else if(o==="lightning_rod")d(7,0,7,9,12,9,"lightning_rod",{uv:{all:[0,4,2,16],u:[2,0,4,2],d:[2,0,4,2]}}),d(6,12,6,10,16,10,"lightning_rod",{uv:{all:[0,0,4,4],u:[4,0,8,4]}});else if(/_bed$/.test(o))d(0,3,0,16,9,16,"wool_colored_"+o.replace("_bed","").replace("light_gray","silver")),/head/.test(c)&&m(M||"back",1,9,.5,15,9.6,8,"wool_colored_white");else if(o==="enchanting_table")d(0,0,0,16,12,16,{u:"enchanting_table_top",d:"obsidian",front:"enchanting_table_side",back:"enchanting_table_side",left:"enchanting_table_side",right:"enchanting_table_side"});else if(/anvil$/.test(o)){let x=/left|right/.test(M)?"left":"front";d(2,0,2,14,4,14,"anvil_base"),m(x,4,4,3,12,5,13,"anvil_base"),m(x,6,5,4,10,10,12,"anvil_base"),m(x,3,10,0,13,16,16,"anvil_base",{keep:1})}else if(o==="stonecutter")d(0,0,0,16,9,16,{u:"stonecutter2_top",d:"stonecutter2_bottom",front:"stonecutter2_side",back:"stonecutter2_side",left:"stonecutter2_side",right:"stonecutter2_side"});else if(/_(head|skull)$/.test(o))M&&!/floor/.test(c)?m(M,4,4,8,12,12,16,"planks_big_oak"):d(4,0,4,12,8,12,"planks_big_oak");else if(/item_frame$/.test(o))m(M||"front",2,2,15,14,14,16,"item_frame");else if(/_shelf$/.test(o))m(M||"front",0,0,11,16,16,16,o);else if(o==="lever"){let x={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,6,9,8]};M?(m(M,5,4,13,11,12,16,"cobblestone"),m(M,7,7,5,9,9,13,"lever",{uv:{all:[7,8,9,16]}})):(d(5,0,4,11,3,12,"cobblestone"),d(7,3,7,9,12,9,"lever",{uv:x}))}else if(o==="redstone_wire"){let x=T=>{let w=p(T);return w&&/^(redstone_wire|repeater|comparator|redstone_torch|lever|redstone_block|dispenser|observer)$/.test(w[3])},u=x("left")||x("right"),v=x("front")||x("back");u===v?d(0,0,0,16,.3,16,"redstone_dust_cross",{only:["u"]}):d(0,0,0,16,.3,16,"redstone_dust_line",{only:["u"],rot:{u:u?1:0}})}else if(o==="repeater"||o==="comparator"){let x=M||"front",u={front:[7,6,9,11],back:[7,6,9,11],left:[7,6,9,11],right:[7,6,9,11],u:[7,6,9,8]},v={front:0,left:3,back:2,right:1}[x];d(0,0,0,16,2,16,{u:o+"_off",d:"stone_slab_top",front:"stone_slab_top",back:"stone_slab_top",left:"stone_slab_top",right:"stone_slab_top"},{rot:{u:v}});let T=(w,I)=>m(x,w,2,I,w+2,7,I+2,"redstone_torch_off",{uv:u});o==="repeater"?(T(7,2),T(7,4+2*+(/delay_(\d)/.exec(c)?.[1]||1))):(T(7,2),T(4,11),T(10,11))}else if(/^(sticky_)?piston$/.test(o)){let x=/(^|\+)up/.test(c)?"u":/(^|\+)down/.test(c)?"d":M||"u",u={u:"d",d:"u",...zt}[x],v={};for(let w of["u","d","front","back","left","right"])v[w]=w===x?o==="piston"?"planks_oak":"piston_top_sticky":w===u?"piston_bottom":"piston_side";let T=x==="u"?{}:x==="d"?{front:2,back:2,left:2,right:2}:{front:{u:0,d:2,left:1,right:3},back:{u:2,d:0,left:3,right:1},left:{u:3,d:3,front:3,back:1},right:{u:1,d:1,front:1,back:3}}[x];d(0,0,0,16,16,16,v,{rot:T})}else if(o==="end_rod")d(7,0,7,9,16,9,"quartz_block_side");else if(o==="bell")d(5,4,5,11,11,11,"gold_block"),d(4,4,4,12,6,12,"gold_block"),d(7,11,7,9,16,9,"planks_big_oak");else{let x=o.match(/_(log|wood|stem)$|^(hay_block|.*basalt|.*pillar)$/),u=x?gs(c):"y",v=u==="x"?{front:1,back:1,u:1,d:1}:u==="z"?{left:1,right:1}:null;/^(loom|crafting_table|furnace|smoker|blast_furnace|cartography_table|chiseled_bookshelf|beehive|barrel)$/.test(o)?d(0,0,0,16,16,16,f,{rot:{u:{front:0,left:3,back:2,right:1}[M||"front"]}}):d(0,0,0,16,16,16,f,v?{rot:v}:{})}}return s}var Mo=`
acacia_shelf acacia_trapdoor amethyst_block amethyst_cluster ancient_debris_side ancient_debris_top angler_pottery_pattern anvil_base
anvil_top_damaged_0 anvil_top_damaged_1 anvil_top_damaged_2 archer_pottery_pattern arms_up_pottery_pattern azalea_leaves azalea_leaves_flowers
azalea_leaves_flowers_opaque azalea_leaves_opaque azalea_plant azalea_side azalea_top bamboo_block bamboo_block_top bamboo_door_bottom bamboo_door_top
bamboo_fence bamboo_fence_gate bamboo_leaf bamboo_mosaic bamboo_planks bamboo_sapling bamboo_shelf bamboo_singleleaf bamboo_small_leaf bamboo_stem
bamboo_trapdoor barrel_bottom barrel_side barrel_top barrel_top_open barrier basalt_side basalt_top beacon bed_feet_end bed_feet_side bed_feet_top
bed_head_end bed_head_side bed_head_top bedrock bee_nest_bottom bee_nest_front bee_nest_front_honey bee_nest_side bee_nest_top beehive_front
beehive_front_honey beehive_side beehive_top beetroots_stage_0 beetroots_stage_1 beetroots_stage_2 beetroots_stage_3 bell_bottom bell_side bell_top
big_dripleaf_side1 big_dripleaf_side2 big_dripleaf_stem big_dripleaf_top birch_shelf birch_trapdoor black_candle black_candle_lit blackstone
blackstone_top blade_pottery_pattern blast_furnace_front_off blast_furnace_front_on blast_furnace_side blast_furnace_top blue_candle blue_candle_lit
blue_ice bone_block_side bone_block_top bookshelf border brewer_pottery_pattern brewing_stand brewing_stand_base brick brittle_ice_0 brittle_ice_1
brittle_ice_2 brittle_ice_3 brown_candle brown_candle_lit bubble_column_down_top_a bubble_column_down_top_b bubble_column_down_top_c
bubble_column_down_top_d bubble_column_inner_a bubble_column_inner_b bubble_column_outer_a bubble_column_outer_b bubble_column_outer_c
bubble_column_outer_d bubble_column_outer_e bubble_column_outer_f bubble_column_outer_g bubble_column_outer_h bubble_column_up_top_a
bubble_column_up_top_b bubble_column_up_top_c bubble_column_up_top_d budding_amethyst burn_pottery_pattern bush cactus_bottom cactus_flower
cactus_side cactus_top cake_bottom cake_inner cake_side cake_top calcite calcite_pillar_side calcite_pillar_top calibrated_sculk_sensor_amethyst
calibrated_sculk_sensor_input_side calibrated_sculk_sensor_top camera_back camera_front camera_side camera_top campfire campfire_log campfire_log_lit
candle candle_lit carried_waterlily carrots_stage3 carrots_stage_0 carrots_stage_1 carrots_stage_2 carrots_stage_3 cartography_table_side1
cartography_table_side2 cartography_table_side3 cartography_table_top cauldron_bottom cauldron_inner cauldron_side cauldron_top cauldron_water
cauldron_water_placeholder cave_vines_body cave_vines_body_berries cave_vines_head cave_vines_head_berries chain1 chain2 chain_command_block_back
chain_command_block_conditional chain_command_block_front chain_command_block_side cherry_door_bottom cherry_door_top cherry_leaves
cherry_leaves_opaque cherry_log_side cherry_log_top cherry_planks cherry_sapling cherry_shelf cherry_trapdoor chest_front chest_side chest_top
chiseled_bookshelf_empty chiseled_bookshelf_occupied chiseled_bookshelf_side chiseled_bookshelf_top chiseled_cinnabar chiseled_copper
chiseled_deepslate chiseled_nether_bricks chiseled_packed_ice chiseled_polished_blackstone chiseled_resin_bricks chiseled_soulshale chiseled_sulfur
chiseled_tuff chiseled_tuff_bricks chiseled_tuff_bricks_top chiseled_tuff_top chorus_flower chorus_flower_dead chorus_plant cinnabar cinnabar_bricks
clay coal_block coal_ore coarse_dirt cobbled_deepslate cobblestone cobblestone_mossy cocoa_stage_0 cocoa_stage_1 cocoa_stage_2 command_block
command_block_back command_block_conditional command_block_front command_block_side comparator_off comparator_on compost compost_ready
composter_bottom composter_side composter_top concrete_black concrete_blue concrete_brown concrete_cyan concrete_gray concrete_green
concrete_light_blue concrete_lime concrete_magenta concrete_orange concrete_pink concrete_powder_black concrete_powder_blue concrete_powder_brown
concrete_powder_cyan concrete_powder_gray concrete_powder_green concrete_powder_light_blue concrete_powder_lime concrete_powder_magenta
concrete_powder_orange concrete_powder_pink concrete_powder_purple concrete_powder_red concrete_powder_silver concrete_powder_white
concrete_powder_yellow concrete_purple concrete_red concrete_silver concrete_white concrete_yellow conduit_cage conduit_wind_horizontal
conduit_wind_vertical copper_bars copper_block copper_bulb copper_bulb_lit copper_bulb_lit_powered copper_bulb_powered copper_chain1 copper_chain2
copper_chest_inventory_front copper_chest_inventory_side copper_chest_inventory_top copper_door_bottom copper_door_top copper_grate copper_lantern
copper_ore copper_torch copper_trapdoor coral_blue coral_blue_dead coral_fan_blue coral_fan_blue_dead coral_fan_pink coral_fan_pink_dead
coral_fan_purple coral_fan_purple_dead coral_fan_red coral_fan_red_dead coral_fan_yellow coral_fan_yellow_dead coral_pink coral_pink_dead
coral_plant_blue coral_plant_blue_dead coral_plant_pink coral_plant_pink_dead coral_plant_purple coral_plant_purple_dead coral_plant_red
coral_plant_red_dead coral_plant_yellow coral_plant_yellow_dead coral_purple coral_purple_dead coral_red coral_red_dead coral_yellow coral_yellow_dead
cracked_deepslate_bricks cracked_deepslate_tiles cracked_nether_bricks cracked_polished_blackstone_bricks crafter_bottom crafter_east
crafter_east_crafting crafter_east_triggered crafter_north crafter_north_crafting crafter_south crafter_south_triggered crafter_top
crafter_top_crafting crafter_top_triggered crafter_west crafter_west_crafting crafter_west_triggered crafting_table_front crafting_table_side
crafting_table_top creaking_heart_side_active creaking_heart_side_dormant creaking_heart_side_inactive creaking_heart_top_active
creaking_heart_top_dormant creaking_heart_top_inactive crimson_fungus crimson_nylium_side crimson_nylium_top crimson_roots crimson_roots_pot
crimson_shelf crying_obsidian cut_copper cyan_candle cyan_candle_lit danger_pottery_pattern dark_oak_shelf dark_oak_trapdoor
daylight_detector_inverted_top daylight_detector_side daylight_detector_top deadbush decorated_pot_base decorated_pot_side deepslate deepslate_bricks
deepslate_coal_ore deepslate_copper_ore deepslate_diamond_ore deepslate_emerald_ore deepslate_gold_ore deepslate_iron_ore deepslate_lapis_ore
deepslate_redstone_ore deepslate_tiles deepslate_top diamond_block diamond_ore dirt dirt_podzol_side dirt_podzol_top dirt_with_roots
dispenser_front_horizontal dispenser_front_vertical door_acacia_lower door_acacia_upper door_birch_lower door_birch_upper door_dark_oak_lower
door_dark_oak_upper door_iron_lower door_iron_upper door_jungle_lower door_jungle_upper door_spruce_lower door_spruce_upper door_wood_lower
door_wood_upper double_plant_fern_bottom double_plant_fern_carried double_plant_fern_top double_plant_grass_bottom double_plant_grass_carried
double_plant_grass_top double_plant_paeonia_bottom double_plant_paeonia_top double_plant_rose_bottom double_plant_rose_top double_plant_sunflower_back
double_plant_sunflower_bottom double_plant_sunflower_front double_plant_sunflower_top double_plant_syringa_bottom double_plant_syringa_top dragon_egg
dried_ghast_state_1_back dried_ghast_state_1_bottom dried_ghast_state_1_front dried_ghast_state_1_left dried_ghast_state_1_right
dried_ghast_state_1_tentacles dried_ghast_state_1_top dried_ghast_state_2_back dried_ghast_state_2_bottom dried_ghast_state_2_front
dried_ghast_state_2_left dried_ghast_state_2_right dried_ghast_state_2_tentacles dried_ghast_state_2_top dried_ghast_state_3_back
dried_ghast_state_3_bottom dried_ghast_state_3_front dried_ghast_state_3_left dried_ghast_state_3_right dried_ghast_state_3_tentacles
dried_ghast_state_3_top dried_ghast_state_4_back dried_ghast_state_4_bottom dried_ghast_state_4_front dried_ghast_state_4_left
dried_ghast_state_4_right dried_ghast_state_4_tentacles dried_ghast_state_4_top dried_kelp_side_a dried_kelp_side_b dried_kelp_top dripstone_block
dropper_front_horizontal dropper_front_vertical emerald_block emerald_ore enchanting_table_bottom enchanting_table_side enchanting_table_top
end_bricks end_gateway end_portal end_rod end_stone ender_chest_front ender_chest_side ender_chest_top endframe_eye endframe_side endframe_top
explorer_pottery_pattern exposed_chiseled_copper exposed_copper exposed_copper_bars exposed_copper_bulb exposed_copper_bulb_lit
exposed_copper_bulb_lit_powered exposed_copper_bulb_powered exposed_copper_chain1 exposed_copper_chain2 exposed_copper_chest_inventory_front
exposed_copper_chest_inventory_side exposed_copper_chest_inventory_top exposed_copper_door_bottom exposed_copper_door_top exposed_copper_grate
exposed_copper_lantern exposed_copper_trapdoor exposed_cut_copper exposed_lightning_rod eyeblossom_blooming eyeblossom_dormant
eyeblossom_eyes_blooming eyeblossom_stem_blooming farmland_dry farmland_wet fern fern_carried fire_0 fire_0_placeholder fire_1 fire_1_placeholder
firefly_bush firefly_bush_firefly fletcher_table_side1 fletcher_table_side2 fletcher_table_top flow_pottery_pattern flower_allium flower_blue_orchid
flower_cornflower flower_dandelion flower_houstonia flower_lily_of_the_valley flower_oxeye_daisy flower_paeonia flower_pot flower_rose
flower_rose_blue flower_tulip_orange flower_tulip_pink flower_tulip_red flower_tulip_white flower_wither_rose flowering_azalea_side
flowering_azalea_top friend_pottery_pattern frogspawn frosted_ice_0 frosted_ice_1 frosted_ice_2 frosted_ice_3 furnace_front_off furnace_front_on
furnace_side furnace_top gilded_blackstone glass glass_black glass_blue glass_brown glass_cyan glass_gray glass_green glass_light_blue glass_lime
glass_magenta glass_orange glass_pane_top glass_pane_top_black glass_pane_top_blue glass_pane_top_brown glass_pane_top_cyan glass_pane_top_gray
glass_pane_top_green glass_pane_top_light_blue glass_pane_top_lime glass_pane_top_magenta glass_pane_top_orange glass_pane_top_pink
glass_pane_top_purple glass_pane_top_red glass_pane_top_silver glass_pane_top_white glass_pane_top_yellow glass_pink glass_purple glass_red
glass_silver glass_white glass_yellow glazed_terracotta_black glazed_terracotta_blue glazed_terracotta_brown glazed_terracotta_cyan
glazed_terracotta_gray glazed_terracotta_green glazed_terracotta_light_blue glazed_terracotta_lime glazed_terracotta_magenta glazed_terracotta_orange
glazed_terracotta_pink glazed_terracotta_purple glazed_terracotta_red glazed_terracotta_silver glazed_terracotta_white glazed_terracotta_yellow
glow_item_frame glow_lichen glowing_obsidian glowstone gold_block gold_ore golden_dandelion grass_block_snow grass_carried grass_path_side
grass_path_top grass_side grass_side_carried grass_side_snowed grass_top gravel gray_candle gray_candle_lit green_candle green_candle_lit
grindstone_pivot grindstone_round grindstone_side guster_pottery_pattern hanging_roots hardened_clay hardened_clay_stained_black
hardened_clay_stained_blue hardened_clay_stained_brown hardened_clay_stained_cyan hardened_clay_stained_gray hardened_clay_stained_green
hardened_clay_stained_light_blue hardened_clay_stained_lime hardened_clay_stained_magenta hardened_clay_stained_orange hardened_clay_stained_pink
hardened_clay_stained_purple hardened_clay_stained_red hardened_clay_stained_silver hardened_clay_stained_white hardened_clay_stained_yellow
hay_block_side hay_block_top heart_pottery_pattern heartbreak_pottery_pattern heavy_core honey_bottom honey_side honey_top honeycomb hopper_inside
hopper_outside hopper_top howl_pottery_pattern ice ice_crystal ice_packed icicle_base icicle_frustrum icicle_middle icicle_side icicle_tip
icicle_tip_merge icicle_top iron_bars iron_block iron_ore iron_trapdoor itemframe_background jigsaw_back jigsaw_front jigsaw_lock jigsaw_side
jukebox_bottom jukebox_side jukebox_top jungle_shelf jungle_trapdoor kelp_a kelp_b kelp_c kelp_d kelp_top kelp_top_bulb ladder lantern lapis_block
lapis_ore large_amethyst_bud lava_flow lava_placeholder lava_still leaf_litter leaves_acacia leaves_acacia_carried leaves_acacia_opaque leaves_big_oak
leaves_big_oak_carried leaves_big_oak_opaque leaves_birch leaves_birch_carried leaves_birch_opaque leaves_jungle leaves_jungle_carried
leaves_jungle_opaque leaves_oak leaves_oak_carried leaves_oak_opaque leaves_spruce leaves_spruce_carried leaves_spruce_opaque lectern_base
lectern_front lectern_sides lectern_top lever light_blue_candle light_blue_candle_lit light_gray_candle light_gray_candle_lit lightning_rod
lightning_rod_powered lime_candle lime_candle_lit lodestone_side lodestone_top log_acacia log_acacia_top log_big_oak log_big_oak_top log_birch
log_birch_top log_jungle log_jungle_top log_oak log_oak_top log_spruce log_spruce_top loom_bottom loom_front loom_side loom_top magenta_candle
magenta_candle_lit magma mangrove_door_bottom mangrove_door_top mangrove_leaves mangrove_leaves_carried mangrove_leaves_opaque mangrove_log_side
mangrove_log_top mangrove_planks mangrove_propagule mangrove_propagule_hanging mangrove_roots_side mangrove_roots_top mangrove_shelf mangrove_trapdoor
medium_amethyst_bud melon_side melon_stem_connected melon_stem_disconnected melon_top miner_pottery_pattern mob_spawner moss_block
mourner_pottery_pattern mud mud_bricks muddy_mangrove_roots_side muddy_mangrove_roots_top mushroom_block_inside mushroom_block_skin_brown
mushroom_block_skin_red mushroom_block_skin_stem mushroom_brown mushroom_red mycelium_side mycelium_top nether_brick nether_gold_ore nether_sprouts
nether_wart_block nether_wart_stage_0 nether_wart_stage_1 nether_wart_stage_2 netherite_block netherrack noteblock oak_shelf observer_back
observer_back_lit observer_front observer_side observer_top obsidian ochre_froglight_side ochre_froglight_top orange_candle orange_candle_lit
orange_poplar_leaves orange_poplar_leaves_opaque oxidized_chiseled_copper oxidized_copper oxidized_copper_bars oxidized_copper_bulb
oxidized_copper_bulb_lit oxidized_copper_bulb_lit_powered oxidized_copper_bulb_powered oxidized_copper_chain1 oxidized_copper_chain2
oxidized_copper_chest_inventory_front oxidized_copper_chest_inventory_side oxidized_copper_chest_inventory_top oxidized_copper_door_bottom
oxidized_copper_door_top oxidized_copper_grate oxidized_copper_lantern oxidized_copper_trapdoor oxidized_cut_copper oxidized_lightning_rod
packed_ice_bricks packed_mud pale_hanging_moss_middle pale_hanging_moss_tip pale_moss pale_moss_block pale_moss_carpet_side_base
pale_moss_carpet_side_tip pale_oak_door_bottom pale_oak_door_top pale_oak_leaves pale_oak_leaves_opaque pale_oak_log_side pale_oak_log_top
pale_oak_planks pale_oak_sapling pale_oak_shelf pale_oak_trapdoor pearlescent_froglight_side pearlescent_froglight_top pink_candle pink_candle_lit
pink_petals pink_petals_stem piston_bottom piston_inner piston_side piston_top_sticky pitcher_crop_bottom pitcher_crop_bottom_stage_1
pitcher_crop_bottom_stage_2 pitcher_crop_bottom_stage_3 pitcher_crop_bottom_stage_4 pitcher_crop_side pitcher_crop_top pitcher_crop_top_stage_3
pitcher_crop_top_stage_4 planks_acacia planks_big_oak planks_birch planks_jungle planks_oak planks_spruce plenty_pottery_pattern
pointed_dripstone_down_base pointed_dripstone_down_frustum pointed_dripstone_down_merge pointed_dripstone_down_middle pointed_dripstone_down_tip
pointed_dripstone_up_base pointed_dripstone_up_frustum pointed_dripstone_up_merge pointed_dripstone_up_middle pointed_dripstone_up_tip
polished_basalt_side polished_basalt_top polished_blackstone polished_blackstone_bricks polished_calcite polished_calcite_bricks
polished_calcite_slab_side polished_cinnabar polished_deepslate polished_sulfur polished_tuff poplar_door_bottom poplar_door_top poplar_log_side
poplar_log_top poplar_planks poplar_sapling poplar_shelf poplar_trapdoor portal portal_placeholder potatoes_stage_0 potatoes_stage_1 potatoes_stage_2
potatoes_stage_3 potent_sulfur potted_azalea_bush_plant potted_azalea_bush_side potted_azalea_bush_top potted_flowering_azalea_bush_plant
potted_flowering_azalea_bush_side potted_flowering_azalea_bush_top powder_snow prismarine_bricks prismarine_dark prismarine_rough
prize_pottery_pattern pumpkin_face_off pumpkin_face_on pumpkin_side pumpkin_stem_connected pumpkin_stem_disconnected pumpkin_top purple_candle
purple_candle_lit purpur_block purpur_pillar purpur_pillar_top quartz_block_bottom quartz_block_chiseled quartz_block_chiseled_top quartz_block_lines
quartz_block_lines_top quartz_block_side quartz_block_top quartz_bricks quartz_ore rail_activator rail_activator_powered rail_detector
rail_detector_powered rail_golden rail_golden_powered rail_normal_turned raw_copper_block raw_gold_block raw_iron_block reactor_core_stage_0
reactor_core_stage_1 reactor_core_stage_2 red_candle red_candle_lit red_nether_brick red_poplar_leaves red_poplar_leaves_opaque red_sand
red_sandstone_bottom red_sandstone_carved red_sandstone_normal red_sandstone_smooth red_sandstone_top red_shrub redstone_block redstone_dust_cross
redstone_dust_line redstone_lamp_off redstone_lamp_on redstone_ore redstone_torch_off redstone_torch_on reeds reinforced_deepslate_bottom
reinforced_deepslate_side reinforced_deepslate_top repeater_off repeater_on repeating_command_block_back repeating_command_block_conditional
repeating_command_block_front repeating_command_block_side resin_block resin_bricks resin_clump respawn_anchor_bottom respawn_anchor_side0
respawn_anchor_side1 respawn_anchor_side2 respawn_anchor_side3 respawn_anchor_side4 respawn_anchor_top respawn_anchor_top_off sand sandstone_bottom
sandstone_carved sandstone_normal sandstone_smooth sandstone_top sapling_acacia sapling_birch sapling_jungle sapling_oak sapling_roofed_oak
sapling_spruce scaffolding_bottom scaffolding_side scaffolding_top scrape_pottery_pattern sculk sculk_catalyst_bottom sculk_catalyst_side
sculk_catalyst_side_bloom sculk_catalyst_top sculk_catalyst_top_bloom sculk_sensor_bottom sculk_sensor_side sculk_sensor_tendril_active
sculk_sensor_tendril_inactive sculk_sensor_top sculk_shrieker_bottom sculk_shrieker_can_summon_inner_top sculk_shrieker_inner_top sculk_shrieker_side
sculk_shrieker_top sculk_vein sea_lantern sea_pickle seagrass seagrass_carried seagrass_doubletall_bottom_a seagrass_doubletall_bottom_b
seagrass_doubletall_top_a seagrass_doubletall_top_b sheaf_pottery_pattern shelf_mushroom_large shelf_mushroom_small shelter_pottery_pattern
short_dry_grass shroomlight shulker_top_black shulker_top_blue shulker_top_brown shulker_top_cyan shulker_top_gray shulker_top_green
shulker_top_light_blue shulker_top_lime shulker_top_magenta shulker_top_orange shulker_top_pink shulker_top_purple shulker_top_red shulker_top_silver
shulker_top_undyed shulker_top_white shulker_top_yellow skull_pottery_pattern slime small_amethyst_bud small_dripleaf_side small_dripleaf_stem_bottom
small_dripleaf_stem_top small_dripleaf_top smithing_table_bottom smithing_table_front smithing_table_side smithing_table_top smoker_bottom
smoker_front_off smoker_front_on smoker_side smoker_top smooth_basalt sniffer_egg_not_cracked_bottom sniffer_egg_not_cracked_east
sniffer_egg_not_cracked_north sniffer_egg_not_cracked_south sniffer_egg_not_cracked_top sniffer_egg_not_cracked_west
sniffer_egg_slightly_cracked_bottom sniffer_egg_slightly_cracked_east sniffer_egg_slightly_cracked_north sniffer_egg_slightly_cracked_south
sniffer_egg_slightly_cracked_top sniffer_egg_slightly_cracked_west sniffer_egg_very_cracked_bottom sniffer_egg_very_cracked_east
sniffer_egg_very_cracked_north sniffer_egg_very_cracked_south sniffer_egg_very_cracked_top sniffer_egg_very_cracked_west snort_pottery_pattern snow
snow_bricks soul_campfire soul_campfire_log_lit soul_fire_0 soul_fire_1 soul_lantern soul_sand soul_soil soul_torch sponge sponge_wet spore_blossom
spore_blossom_base spruce_shelf spruce_trapdoor stone stone_andesite stone_andesite_smooth stone_diorite stone_diorite_smooth stone_granite
stone_granite_smooth stone_slab_side stone_slab_top stonebrick stonebrick_carved stonebrick_cracked stonebrick_mossy stonecutter2_bottom
stonecutter2_saw stonecutter2_side stonecutter2_top stonecutter_bottom stonecutter_other_side stonecutter_side stonecutter_top straw_bed
stripped_acacia_log stripped_acacia_log_top stripped_bamboo_block stripped_bamboo_block_top stripped_birch_log stripped_birch_log_top
stripped_cherry_log_side stripped_cherry_log_top stripped_dark_oak_log stripped_dark_oak_log_top stripped_jungle_log stripped_jungle_log_top
stripped_mangrove_log_side stripped_mangrove_log_top stripped_oak_log stripped_oak_log_top stripped_pale_oak_log_side stripped_pale_oak_log_top
stripped_poplar_log_side stripped_poplar_log_top stripped_poplar_side_log stripped_spruce_log stripped_spruce_log_top structure_air structure_block
structure_block_corner structure_block_data structure_block_export structure_block_load structure_block_save structure_void sulfur sulfur_bricks
sulfur_spike_down_base sulfur_spike_down_frustum sulfur_spike_down_middle sulfur_spike_down_tip sulfur_spike_down_tip_merge sulfur_spike_up_base
sulfur_spike_up_frustum sulfur_spike_up_middle sulfur_spike_up_tip sulfur_spike_up_tip_merge suspicious_gravel_0 suspicious_gravel_1
suspicious_gravel_2 suspicious_gravel_3 suspicious_sand_0 suspicious_sand_1 suspicious_sand_2 suspicious_sand_3 sweet_berry_bush_stage0
sweet_berry_bush_stage1 sweet_berry_bush_stage2 sweet_berry_bush_stage3 tall_dry_grass tallgrass tallgrass_carried target_side target_top tinted_glass
tnt_bottom tnt_side tnt_top torch_on torchflower torchflower_crop_stage_0 torchflower_crop_stage_1 trapdoor trapped_chest_front trial_spawner_bottom
trial_spawner_side trial_spawner_side_active trial_spawner_side_active_ominous trial_spawner_side_inactive trial_spawner_side_inactive_ominous
trial_spawner_top trial_spawner_top_active trial_spawner_top_active_ominous trial_spawner_top_ejecting_reward
trial_spawner_top_ejecting_reward_ominous trial_spawner_top_inactive trial_spawner_top_inactive_ominous trial_spawner_top_open trip_wire
trip_wire_source tuff tuff_bricks turtle_egg_not_cracked turtle_egg_slightly_cracked turtle_egg_very_cracked twisting_vines_base twisting_vines_bottom
vault_bottom vault_bottom_ominous vault_front_ejecting vault_front_ejecting_ominous vault_front_off vault_front_off_ominous vault_front_on
vault_front_on_ominous vault_side_off vault_side_off_ominous vault_side_on vault_side_on_ominous vault_top vault_top_ejecting
vault_top_ejecting_ominous vault_top_ominous verdant_froglight_side verdant_froglight_top vine vine_carried warped_fungus warped_nylium_side
warped_nylium_top warped_roots warped_roots_pot warped_shelf warped_wart_block water_flow water_flow_grey water_placeholder water_still
water_still_grey waterlily weathered_chiseled_copper weathered_copper weathered_copper_bars weathered_copper_bulb weathered_copper_bulb_lit
weathered_copper_bulb_lit_powered weathered_copper_bulb_powered weathered_copper_chain1 weathered_copper_chain2 weathered_copper_chest_inventory_front
weathered_copper_chest_inventory_side weathered_copper_chest_inventory_top weathered_copper_door_bottom weathered_copper_door_top
weathered_copper_grate weathered_copper_lantern weathered_copper_trapdoor weathered_cut_copper weathered_lightning_rod web weeping_vines
weeping_vines_base weeping_vines_bottom weeping_vines_plant wheat_stage_0 wheat_stage_1 wheat_stage_2 wheat_stage_3 wheat_stage_4 wheat_stage_5
wheat_stage_6 wheat_stage_7 white_candle white_candle_lit wildflowers wildflowers_stem wool_colored_black wool_colored_blue wool_colored_brown
wool_colored_cyan wool_colored_gray wool_colored_green wool_colored_light_blue wool_colored_lime wool_colored_magenta wool_colored_orange
wool_colored_pink wool_colored_purple wool_colored_red wool_colored_silver wool_colored_white wool_colored_yellow yellow_candle yellow_candle_lit
yellow_poplar_leaves yellow_poplar_leaves_opaque
`.trim().split(/\s+/);var ec=i=>/_banner$/.test(i[3])&&dr(i[4]).length>0,Ql=new Map;function Og(i){if(Ql.has(i))return Ql.get(i);let[e,t]=i.slice(6).split("|"),n=new Bn(Eu(e,dr(t)),20,40,Yt);return Object.assign(n,{colorSpace:bt,magFilter:ht,minFilter:$t,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),Ql.set(i,n),n}function tc(i,{W:e,D:t,mark:n}){let s=new Map;for(let r of i){let a=r[0]+(n&&r[5][6]==="guess"?"!":"");s.has(a)||s.set(a,[]),s.get(a).push(r)}return[...s].map(([r,a])=>{let l=[],h=[],o=[];a.forEach(([,d,g],S)=>{for(let m=0;m<4;m++)l.push(d[m*3]-e/2,d[m*3+1],t/2-d[m*3+2]),h.push(g[m*2],g[m*2+1]);let _=S*4;o.push(_,_+1,_+2,_,_+2,_+3)});let c=new Pt;c.setAttribute("position",new Rt(l,3)),c.setAttribute("uv",new Rt(h,2)),c.setIndex(o),c.computeVertexNormals();let p=r.endsWith("!"),f=new St(c,new xi({map:Og(p?r.slice(0,-1):r),color:p?"#ff9b3a":"#ffffff"}));return f.castShadow=f.receiveShadow=!0,f.userData={rows:a.map(d=>d[5]),worn:!0,pick:!0},f})}var Lu=(i,e)=>tc(fr(i).filter(t=>t[0].startsWith("cloth:")),e);var Du={white:"#e9ecec",light_gray:"#9d9d97",gray:"#474f52",black:"#1d1d21",brown:"#835432",red:"#b02e26",orange:"#f9801d",yellow:"#fed83d",lime:"#80c71f",green:"#5e7c16",cyan:"#169c9c",light_blue:"#3ab3da",blue:"#3c44aa",purple:"#8932b8",magenta:"#c74ebd",pink:"#f38baa"},xt=16,ai=null,Ou=new Set,nc=()=>ai,ku=i=>Ou.add(i);async function Bu(i){let e=await createImageBitmap(i),t=e.width/xt;if(t!==40||Mo.length>t*(e.height/xt))throw new Error("\uADF8\uB9BC \uBB36\uC74C\uC774 \uB2E4\uB985\uB2C8\uB2E4");let n=Object.assign(document.createElement("canvas"),{width:e.width,height:e.height}),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,n.width,n.height).data,a=[...Mo,...Object.keys(Du).map(c=>"banner:"+c),"plain"],l=new Uint8Array(a.length*xt*xt*4),h=new Map(a.map((c,p)=>[c,p]));a.forEach((c,p)=>{let f=p*xt*xt*4;if(p<Mo.length){let g=p%t*xt,S=Math.floor(p/t)*xt;for(let _=0;_<xt;_++){let m=((S+_)*n.width+g)*4;l.set(r.subarray(m,m+xt*4),f+_*xt*4)}return}let d=c==="plain"?[255,255,255]:[1,3,5].map(g=>parseInt(Du[c.slice(7)].slice(g,g+2),16));for(let g=0;g<xt*xt;g++){let S=g%xt,_=Math.floor(g/xt),m=c==="plain"?1:(S===0||S===15||_===15?.8:1)-(S*7+_*5)%3*.02;for(let M=0;M<3;M++)l[f+g*4+M]=d[M]*m;l[f+g*4+3]=255}});let o=new _i(l,xt,xt,a.length);Object.assign(o,{format:Yt,type:Ot,colorSpace:bt,magFilter:ht,minFilter:$t,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),ai={tex:o,index:h,data:l};for(let c of Ou)c()}var Nu=i=>new qe(i);function zu(i){if(!ai)return null;let e=Xn(i),t=Array.isArray(e)?e[1]:e||gr(i).front;/_banner$/.test(i)&&(t="banner:"+i.replace("_banner","")),i==="glass_pane"?t="glass":/_stained_glass_pane$/.test(i)&&(t="glass_"+i.replace("_stained_glass_pane","").replace("light_gray","silver"));let n=ai.index.get(t);if(n===void 0)return null;let s=Object.assign(document.createElement("canvas"),{width:xt,height:xt}),r=s.getContext("2d"),a=r.createImageData(xt,xt),l=n*xt*xt*4,h=hi(t),o=h?[1,3,5].map(c=>parseInt(h.slice(c,c+2),16)/255):[1,1,1];for(let c=0;c<a.data.length;c++)a.data[c]=ai.data[l+c]*(c%4<3?o[c%4]:1);return r.putImageData(a,0,0),s.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block;border-radius:inherit;image-rendering:pixelated",s}function Uu(i){let e=new xi({vertexColors:!0,transparent:i,depthWrite:!i,opacity:i?.72:1});return e.onBeforeCompile=t=>{t.uniforms.tiles={value:ai.tex},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tile;varying vec3 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTile=tile;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tiles;varying vec3 vTile;`).replace("#include <map_fragment>",`vec4 bit=texture(tiles,vec3(vTile.xy,floor(vTile.z+.5)));${i?"":"if(bit.a<.42)discard;bit.a=1.;"}diffuseColor*=bit;`)},e.customProgramCacheKey=()=>i?"worn-clear":"worn",e}var Fu=/^water|^glass_|^(ice|slime|honey_)/;function Vu(i,{W:e,D:t,focus:n,mark:s,turn:r=0}){let a=Ai(i,n),l=n?i.filter(a):i,h=n?i.filter(g=>!a(g)):[],o=[],c=(g,S)=>{let _=g.flatMap(I=>I[4]==="x"?[I,null].map((U,L)=>[I,L]):[[I,0]]),m=_.length,M=new Float32Array(m*12),R=new Float32Array(m*12),A=new Float32Array(m*12),P=new Float32Array(m*12),x=new Uint32Array(m*6),u=new Array(m),v=new Map;_.forEach(([[I,U,L,O,F,q],B],$)=>{let V=ai.index.get(I),z=O||"#ffffff";V===void 0&&(V=ai.index.get("plain"),z=Ti(q[3]));let le=s&&q[6]==="guess",be=z+le;if(!v.has(be)){let me=Nu(z);le&&me.multiply(Nu("#ff9b3a")),v.set(be,me)}let Le=v.get(be),Z=[];for(let me=0;me<4;me++){let j=U[me*3]-e/2,Te=U[me*3+1],re=t/2-U[me*3+2],te=$*12+me*3;Z.push([j,Te,re]),M.set([j,Te,re],te),A.set([L[me*2],L[me*2+1],V],te),P.set([Le.r,Le.g,Le.b],te)}let ce=[0,1,0];if(F!=="x"){let[me,j,Te]=[Z[1].map((te,ue)=>te-Z[0][ue]),Z[2].map((te,ue)=>te-Z[0][ue])].concat(0);ce=[me[1]*j[2]-me[2]*j[1],me[2]*j[0]-me[0]*j[2],me[0]*j[1]-me[1]*j[0]];let re=Math.hypot(...ce)||1;ce=ce.map(te=>te/re)}for(let me=0;me<4;me++)R.set(ce,$*12+me*3);let pe=$*4;x.set(B?[pe,pe+2,pe+1,pe,pe+3,pe+2]:[pe,pe+1,pe+2,pe,pe+2,pe+3],$*6),u[$]=q});let T=new Pt;for(let[I,U]of[["position",M],["normal",R],["tile",A],["color",P]])T.setAttribute(I,new Wt(U,3));T.setIndex(new Wt(x,1));let w=new St(T,S);return w.userData={rows:u,worn:!0,pick:!0},w},p=fr(l,{turn:r}),f=p.filter(g=>!Fu.test(g[0])&&!g[0].startsWith("cloth:")),d=p.filter(g=>Fu.test(g[0]));if(f.length){let g=c(f,Uu(!1));g.castShadow=g.receiveShadow=!0,o.push(g)}if(d.length){let g=c(d,Uu(!0));g.receiveShadow=!0,g.renderOrder=2,o.push(g)}if(o.push(...tc(p.filter(g=>g[0].startsWith("cloth:")),{W:e,D:t,mark:s})),h.length){let g=c(fr(h,{turn:r}),new rn({color:10466500,transparent:!0,opacity:.045,depthWrite:!1}));g.userData.pick=!1,g.renderOrder=3,o.push(g)}return o}var kg=Object.fromEntries("smooth_quartz \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBE14\uB85D gray_concrete \uD68C\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 smooth_quartz_slab \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBC18_\uBE14\uB85D andesite_slab \uC548\uC0B0\uC554_\uBC18_\uBE14\uB85D gray_stained_glass_pane \uD68C\uC0C9_\uC0C9\uC720\uB9AC\uD310 jungle_planks \uC815\uAE00\uB098\uBB34_\uD310\uC790 cyan_stained_glass \uCCAD\uB85D\uC0C9_\uC0C9\uC720\uB9AC smooth_quartz_stairs \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uACC4\uB2E8 polished_deepslate_wall \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uB2F4\uC7A5 brown_wool \uAC08\uC0C9_\uC591\uD138 cyan_concrete \uCCAD\uB85D\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 black_stained_glass_pane \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC\uD310 stone_slab \uB3CC_\uBC18_\uBE14\uB85D black_carpet \uAC80\uC740\uC0C9_\uC591\uD0C4\uC790 polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554 acacia_trapdoor \uC544\uCE74\uC2DC\uC544\uB098\uBB34_\uB2E4\uB77D\uBB38 lantern \uB79C\uD134 gray_wool \uD68C\uC0C9_\uC591\uD138 iron_trapdoor \uCCA0_\uB2E4\uB77D\uBB38 white_carpet \uD770\uC0C9_\uC591\uD0C4\uC790 sea_lantern \uBC14\uB2E4_\uB79C\uD134 dark_oak_trapdoor \uC9D9\uC740_\uCC38\uB098\uBB34_\uB2E4\uB77D\uBB38 polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554 gray_carpet \uD68C\uC0C9_\uC591\uD0C4\uC790 cyan_carpet \uCCAD\uB85D\uC0C9_\uC591\uD0C4\uC790 light_gray_carpet \uD68C\uBC31\uC0C9_\uC591\uD0C4\uC790 black_wool \uAC80\uC740\uC0C9_\uC591\uD138 water \uBB3C dark_oak_door \uC9D9\uC740_\uCC38\uB098\uBB34_\uBB38 flower_pot \uD654\uBD84 red_carpet \uBE68\uAC04\uC0C9_\uC591\uD0C4\uC790 grass_block \uC794\uB514_\uBE14\uB85D azure_bluet \uC120\uC560\uAE30\uBCC4\uAF43 oak_leaves \uCC38\uB098\uBB34_\uC78E red_tulip \uBE68\uAC04\uC0C9_\uD2A4\uB9BD stone \uB3CC polished_deepslate \uC724\uB098\uB294_\uC2EC\uCE35\uC554 oak_planks \uCC38\uB098\uBB34_\uD310\uC790 spruce_planks \uAC00\uBB38\uBE44\uB098\uBB34_\uD310\uC790 bricks \uBCBD\uB3CC glass \uC720\uB9AC glass_pane \uC720\uB9AC\uD310 white_wool \uD770\uC0C9_\uC591\uD138 red_wool \uBE68\uAC04\uC0C9_\uC591\uD138 poppy \uC591\uADC0\uBE44 dandelion \uBBFC\uB4E4\uB808 white_tulip \uD770\uC0C9_\uD2A4\uB9BD orange_tulip \uC8FC\uD669\uC0C9_\uD2A4\uB9BD black_stained_glass \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC pale_oak_slab \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uBC18_\uBE14\uB85D pale_oak_stairs \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uACC4\uB2E8 ladder \uC0AC\uB2E4\uB9AC iron_bars \uCCA0\uCC3D cherry_leaves \uBC9A\uB098\uBB34_\uC78E mangrove_trapdoor \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34_\uB2E4\uB77D\uBB38 chest \uC0C1\uC790".match(/\S+ \S+/g).map(i=>i.split(" "))),So=Object.fromEntries("redstone_wire \uB808\uB4DC\uC2A4\uD1A4_\uAC00\uB8E8|repeater \uB808\uB4DC\uC2A4\uD1A4_\uC911\uACC4\uAE30|comparator \uB808\uB4DC\uC2A4\uD1A4_\uBE44\uAD50\uAE30|piston \uD53C\uC2A4\uD1A4|sticky_piston \uB048\uB048\uC774_\uD53C\uC2A4\uD1A4|obsidian \uD751\uC694\uC11D|slime \uC2AC\uB77C\uC784_\uBE14\uB85D|honey_block \uAFC0_\uBE14\uB85D|redstone_torch \uB808\uB4DC\uC2A4\uD1A4_\uD683\uBD88|redstone_block \uB808\uB4DC\uC2A4\uD1A4_\uBE14\uB85D|lever \uB808\uBC84|hopper \uD638\uD37C|lava \uC6A9\uC554|dispenser \uBC1C\uC0AC\uAE30|oak_button \uCC38\uB098\uBB34_\uBC84\uD2BC|quartz_block \uC11D\uC601_\uBE14\uB85D|white_concrete_powder \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8_\uAC00\uB8E8|anvil \uBAA8\uB8E8|shroomlight \uBC84\uC12F\uBD88|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|light_gray_banner \uD68C\uBC31\uC0C9_\uD604\uC218\uB9C9|green_banner \uCD08\uB85D\uC0C9_\uD604\uC218\uB9C9|deepslate_tile_wall \uC2EC\uCE35\uC554_\uD0C0\uC77C_\uB2F4\uC7A5|dark_oak_sign \uC9D9\uC740_\uCC38\uB098\uBB34_\uD45C\uC9C0\uD310|spruce_sign \uAC00\uBB38\uBE44\uB098\uBB34_\uD45C\uC9C0\uD310|andesite_wall \uC548\uC0B0\uC554_\uB2F4\uC7A5|grindstone \uC22B\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|packed_mud \uB2E4\uC9C4_\uC9C4\uD759|mud_brick_wall \uC9C4\uD759_\uBCBD\uB3CC_\uB2F4\uC7A5|granite \uD654\uAC15\uC554|polished_diorite_stairs \uC724\uB098\uB294_\uC12C\uB85D\uC554_\uACC4\uB2E8|tuff_brick_slab \uC751\uD68C\uC554_\uBCBD\uB3CC_\uBC18_\uBE14\uB85D|polished_deepslate_slab \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uBC18_\uBE14\uB85D|andesite \uC548\uC0B0\uC554|azalea_leaves \uC9C4\uB2EC\uB798_\uC78E|allium \uC54C\uB9AC\uC6C0|bamboo \uB300\uB098\uBB34|barrel \uD1B5|birch_leaves \uC790\uC791\uB098\uBB34_\uC78E|spruce_leaves \uAC00\uBB38\uBE44\uB098\uBB34_\uC78E|black_banner \uAC80\uC740\uC0C9_\uD604\uC218\uB9C9|brown_banner \uAC08\uC0C9_\uD604\uC218\uB9C9|orange_banner \uC8FC\uD669\uC0C9_\uD604\uC218\uB9C9|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|blue_orchid \uD30C\uB780\uC0C9_\uB09C\uCD08|calcite \uBC29\uD574\uC11D|campfire \uBAA8\uB2E5\uBD88|chain \uC0AC\uC2AC|cherry_log \uBC9A\uB098\uBB34_\uC6D0\uBAA9|cobbled_deepslate \uC2EC\uCE35\uC554_\uC870\uC57D\uB3CC|cobblestone \uC870\uC57D\uB3CC|cobweb \uAC70\uBBF8\uC904|deepslate_brick \uC2EC\uCE35\uC554_\uBCBD\uB3CC|deepslate_tile \uC2EC\uCE35\uC554_\uD0C0\uC77C|deepslate_tiles \uC2EC\uCE35\uC554_\uD0C0\uC77C|dead_brain_coral_block \uC8FD\uC740_\uB1CC_\uC0B0\uD638_\uBE14\uB85D|decorated_pot \uC7A5\uC2DD\uB41C_\uB3C4\uC790\uAE30|dark_oak \uC9D9\uC740_\uCC38\uB098\uBB34|fern \uACE0\uC0AC\uB9AC|large_fern \uD070_\uACE0\uC0AC\uB9AC|glass_pane \uC720\uB9AC\uD310|gravel \uC790\uAC08|hay_block \uAC74\uCD08_\uB354\uBBF8|jungle \uC815\uAE00\uB098\uBB34|lectern \uB3C5\uC11C\uB300|light_gray_wool \uD68C\uBC31\uC0C9_\uC591\uD138|lime_wool \uC5F0\uB450\uC0C9_\uC591\uD138|lightning_rod \uD53C\uB8B0\uCE68|lilac \uB77C\uC77C\uB77D|loom \uBCA0\uD2C0|mossy_cobblestone \uC774\uB07C_\uB080_\uC870\uC57D\uB3CC|mud_brick \uC9C4\uD759_\uBCBD\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|mushroom_stem \uBC84\uC12F_\uC790\uB8E8|note_block \uC18C\uB9AC_\uBE14\uB85D|oak \uCC38\uB098\uBB34|podzol \uD68C\uBC31\uD1A0|polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554|polished_diorite \uC724\uB098\uB294_\uC12C\uB85D\uC554|polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554|polished_tuff \uC724\uB098\uB294_\uC751\uD68C\uC554|redstone_lamp \uB808\uB4DC\uC2A4\uD1A4_\uC870\uBA85|rose_bush \uC7A5\uBBF8_\uB364\uBD88|sandstone \uC0AC\uC554|smooth_stone \uB9E4\uB044\uB7EC\uC6B4_\uB3CC|spruce \uAC00\uBB38\uBE44\uB098\uBB34|stone \uB3CC|stone_brick \uC11D\uC7AC_\uBCBD\uB3CC|stone_bricks \uC11D\uC7AC_\uBCBD\uB3CC|torch \uD683\uBD88|tuff \uC751\uD68C\uC554|tuff_bricks \uC751\uD68C\uC554_\uBCBD\uB3CC|white_concrete \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8|birch \uC790\uC791\uB098\uBB34|mangrove \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34|crafting_table \uC81C\uC791\uB300".split("|").map(i=>i.split(" "))),Bg="stairs \uACC4\uB2E8|slab \uBC18_\uBE14\uB85D|wall \uB2F4\uC7A5|fence_gate \uC6B8\uD0C0\uB9AC_\uBB38|fence \uC6B8\uD0C0\uB9AC|trapdoor \uB2E4\uB77D\uBB38|door \uBB38|planks \uD310\uC790|log \uC6D0\uBAA9|wood \uB098\uBB34".split("|").map(i=>i.split(" "));function zg(i){let e=i.startsWith("stripped_")?"\uAECD\uC9C8_\uBC97\uAE34_":"";if(e&&(i=i.slice(9)),So[i])return e+So[i];for(let[t,n]of Bg)if(i.endsWith("_"+t)&&So[i.slice(0,-t.length-1)])return e+So[i.slice(0,-t.length-1)]+"_"+n}var ic=i=>/:(big|small)$/.test(i)?(i.endsWith(":big")?"\uD070 ":"\uC791\uC740 ")+ic(i.replace(/:.*/,"")):(kg[i]||zg(i))?.replaceAll("_"," ")||i;function Gg(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=171;function s(){return n=n*16807%2147483647,n/2147483647}let r=i==="grass",a=i==="tile",l=i==="brick"||a,h=i==="wood";t.fillStyle=r?"#92b366":"#fff",t.fillRect(0,0,128,128);for(let c=0;c<(r?6500:a||h?420:1200);c++)t.fillStyle="rgba("+(r&&s()>.5?"224,245,150":"30,35,38")+","+s()*(r?.12:a?.09:l?.2:h?.13:.035)+")",t.fillRect(s()*128,s()*128,r?2:h?18:5,r?4:h?2:5);if(a)for(let[c,p]of[[0,62],[64,126]])t.fillStyle="#0c101566",t.fillRect(0,c+59,128,5),t.fillRect(p-2,c,5,60),t.fillStyle="#ffffff55",t.fillRect(0,c,128,4),t.fillRect((p+3)%128,c,3,58);else if(l||h)for(let c=0;c<128;c+=32)t.fillStyle="#14191f48",t.fillRect(0,c,128,3),t.fillStyle="#ffffff77",t.fillRect(0,c+3,128,2),l&&(t.fillStyle="#14191f46",t.fillRect(c%64?86:26,c,3,32));i==="stone"&&(t.strokeStyle="#8596a044",t.strokeRect(.5,.5,127,127));let o=new is(e);return o.colorSpace=bt,o.anisotropy=4,r&&(o.wrapS=o.wrapT=Jn,o.repeat.set(86,86)),o}function Hg(i){let e=new Map;for(let[t,n,s]of i){let r=e.get(n);r?(t<r[0]&&(r[0]=t),t>=r[1]&&(r[1]=t+1),s<r[2]&&(r[2]=s),s>=r[3]&&(r[3]=s+1)):e.set(n,[t,t+1,s,s+1])}return[...e].flatMap(([t,[n,s,r,a]])=>[t,t+1].flatMap(l=>[[n,l,r],[s,l,r],[n,l,a],[s,l,a]]))}function Wg(i,e){let t=document.createElement("canvas");t.setAttribute("aria-label","\uC6D0\uADFC \uBAA8\uD615 \xB7 \uBE14\uB85D \uC120\uD0DD"),t.style.display="none",i.after(t);let n=Tu(i,e),s=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return i.dataset.fallback="true",n;let r=new xo({canvas:t,context:s,alpha:!0,antialias:!0});r.setPixelRatio(Math.min(2,devicePixelRatio)),r.shadowMap.enabled=!0,r.shadowMap.type=vi,r.outputColorSpace=bt;let a=new Ns,l=new Ht(30,1,.1,1800),h=new Ys(15988479,15391434,1.8);a.add(h);let o=new Js(16775925,2.46);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.normalBias=.035,o.shadow.bias=-15e-5,o.shadow.radius=3,a.add(o,o.target);let c=new On;a.add(c);let p=document.createElement("canvas");p.width=p.height=96;let f=p.getContext("2d"),d=f.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,"rgba(255,239,171,.72)"),d.addColorStop(.28,"rgba(255,180,91,.36)"),d.addColorStop(1,"rgba(255,160,64,0)"),f.fillStyle=d,f.fillRect(0,0,96,96);let g=new ts({map:new is(p),blending:js,depthWrite:!1}),S=new Vn,_=new It,m=new Ks,M=Object.fromEntries(["brick","tile","wood","stone","quartz","grass"].map(re=>[re,Gg(re)])),R={landscape:new Qt({roughness:1}),plain:new Qt({roughness:.83}),quartz:new Qt({map:M.quartz,roughness:.45}),stone:new Qt({map:M.stone,roughness:.84}),brick:new Qt({map:M.brick,roughness:.76}),tile:new Qt({map:M.tile,roughness:.8}),wood:new Qt({map:M.wood,roughness:.8}),glow:new rn({color:16772812}),glass:new ss({transparent:!0,opacity:.24,depthWrite:!1,shininess:100,specular:16777215}),water:new ss({transparent:!0,opacity:.29,depthWrite:!1,shininess:65,specular:12320767}),rim:new rn({transparent:!0,opacity:.52,depthWrite:!1}),faint:new rn({transparent:!0,opacity:.038,depthWrite:!1}),active:new rn({color:6946765})},A=new St(new gi(1400,1400),new Qt({map:M.grass,color:11852171,roughness:1}));A.rotation.x=-Math.PI/2,A.position.y=-.015,A.receiveShadow=!0,a.add(A);let P=A.geometry,x=new St(new Pt,new Qt({color:7951674,roughness:1,side:an}));x.receiveShadow=!0,a.add(x);function u(){let{cells:re,W:te,D:ue,ground:ye,villa:Ie}=T,ze=new Map;if(!Ie&&ye>0)for(let[Je,C,Re]of re)C<ye&&ze.set(Je+","+Re,Math.min(C,ze.get(Je+","+Re)??C));if(A.geometry!==P&&A.geometry.dispose(),x.geometry.dispose(),x.geometry=new Pt,x.visible=ze.size>0,!ze.size)return void(A.geometry=P);let ke=Je=>{let C=new Pt;return C.setAttribute("position",new Rt(Je.flatMap(([Re,de,ve,H])=>[...Re,...de,...ve,...Re,...ve,...H]),3)),C.computeVertexNormals(),C},dt=[],Ke=[],je=te/2,Fe=ue/2,Ze=(Je,C,Re,de)=>dt.push([[Je,C,0],[Re,C,0],[Re,de,0],[Je,de,0]]);Ze(-700,-700,700,-Fe),Ze(-700,Fe,700,700),Ze(-700,-Fe,-je,Fe),Ze(je,-Fe,700,Fe);for(let Je=0;Je<te;Je++)for(let C=0;C<ue;C++){let Re=(E,b)=>ze.get(E+","+b)??ye,de=Re(Je,C),ve=Je-je,H=ve+1,Ve=Fe-C,Ae=Ve-1;if(de===ye){Ze(ve,C-Fe,H,C-Fe+1);continue}let Ce=de+.01;Ke.push([[ve,Ce,Ve],[H,Ce,Ve],[H,Ce,Ae],[ve,Ce,Ae]]);for(let[E,b,k,ne]of[[Je-1,C,[ve,Ve],[ve,Ae]],[Je+1,C,[H,Ve],[H,Ae]],[Je,C-1,[ve,Ve],[H,Ve]],[Je,C+1,[ve,Ae],[H,Ae]]]){let ee=Re(E,b)-.1;ee>Ce&&Ke.push([[k[0],Ce,k[1]],[ne[0],Ce,ne[1]],[ne[0],ee,ne[1]],[k[0],ee,k[1]]])}}A.geometry=ke(dt);let at=A.geometry.attributes.position;A.geometry.setAttribute("uv",new Rt(Array.from({length:at.count},(Je,C)=>[at.getX(C)/1400+.5,at.getY(C)/1400+.5]).flat(),2)),x.geometry=ke(Ke)}a.fog=new Ds(13821684,.0039),t.style.background="linear-gradient(#96c6f1,#d2e6f4 22%,#c5d9ba)";let v=[],T,w=1,I=-.31256,U=null,L=.11635,O=[],F,q=0,B=0,$=!1,V,z=new Map,le=new Xs;function be(re,te,ue){if(!Sc)return null;let ye=Mc(re,te);return/^[a-z0-9_]+$/.test(ye)?(z.has(ye)||(z.set(ye,null),le.load("/texture/"+ye,Ie=>{Ie.colorSpace=bt,Ie.magFilter=ht,Ie.minFilter=$t,Ie.anisotropy=4,Ie.image.height>Ie.image.width&&(Ie.repeat.y=Ie.image.width/Ie.image.height,Ie.offset.y=1-Ie.repeat.y);let ze="tex_"+ye,ke=R[ue].clone();ke.map=Ie,ke.alphaTest=ue==="glass"||ue==="water"?0:.22,ue==="glass"&&(ke.opacity=re==="black_stained_glass_pane"?.44:.32,ke.transparent=!0),ue==="water"&&(ke.opacity=.37,ke.transparent=!0),R[ze]=ke,z.set(ye,ze),T&&!T.flat&&(clearTimeout(V),V=setTimeout(()=>{T.flat||(Le(),j())},75))},void 0,()=>{})),z.get(ye)):null}function Le(){for(let C of v)a.remove(C),C.userData.worn?(C.geometry.dispose(),C.material.dispose()):C.dispose();c.clear(),v=[];let{cells:re,W:te,H:ue,D:ye,chosen:Ie,focus:ze,mark:ke}=T,dt=new Map(re.map(C=>[C.slice(0,3).join(),C[3]])),Ke={},je=(C,Re,de)=>dt.get([C,Re,de].join()),Fe=Math.max(te,ye,ue);if(A.position.y=T.villa&&ue>1?.985:T.ground>0?T.ground-.09:-.015,a.fog.density=.102/Fe,o.position.set(-Fe*1.3,Fe*1.8,Fe*.84),o.target.position.set(0,ue/2,0),Object.assign(o.shadow.camera,{left:-Fe,right:Fe,top:Fe,bottom:-Fe,far:Fe*6,near:.25}),o.shadow.camera.updateProjectionMatrix(),A.visible=!ze,nc())return Z(re);let Ze=re.filter(C=>C[3].endsWith("leaves")).length,at=Ai(re,ze),Je=new Map(re.filter(C=>C[3].endsWith("chest")).map(C=>[C.slice(0,3).join(),C]));for(let C of re){let ae=function(ie=0,J=0,K=0,fe=1,Pe=1,D=1,Q=b,se=k){ne&&se===k&&!(ke&&Ae==="guess")&&Q===b&&(se=ne,Q=H==="grass_block"||H.endsWith("leaves")?{birch_leaves:"#8c9d58",azalea_leaves:"#7fa04a",spruce_leaves:"#64895f"}[H]||"#85be54":H==="water"?"#5daab5":"#ffffff"),se=Ce?"active":E?"faint":se,(Ke[se]??=[]).push([Re+(ie+fe)/2-te/2,de+(J+Pe)/2,ye/2-ve-(K+D)/2,fe-ie,Pe-J,D-K,Ce?"#ffffff":ke&&Ae==="guess"?"#ff9b3a":Q,C])},[Re,de,ve,H,Ve,,Ae]=C,Ce=Ie&&Re===Ie[0]&&de===Ie[1]&&ve===Ie[2],E=ze&&!at(C);if(!E&&ec(C))continue;let b=ke&&Ae==="guess"?"#ff9b3a":{gray_concrete:"#40434a",polished_deepslate_wall:"#55545a",smooth_quartz:"#f5f3ee",smooth_quartz_stairs:"#f5f3ee",smooth_quartz_slab:"#f5f3ee",cyan_stained_glass:"#88e1f1",gray_stained_glass_pane:"#8498ad",water:"#539ca5",grass_block:"#68933d"}[H]||Ti(H),k=H.includes("quartz")?"quartz":/deepslate_(tile|brick)|stone_brick|tuff_brick|blackstone_brick/.test(H)?"tile":/deepslate|bricks|cobble|blackstone/.test(H)?"brick":/planks|oak|acacia|spruce|birch|jungle|cherry|mangrove|bamboo_block|barrel|lectern|_log$|_wood$/.test(H)&&!/leaves/.test(H)?"wood":/glass/.test(H)?"glass":H==="water"?"water":/lantern|glowstone|froglight|shroomlight|redstone_lamp/.test(H)?"glow":/stone|andesite|granite|tuff|diorite|terracotta|mud/.test(H)?"stone":"plain",ne=/flower_pot|tulip|poppy|dandelion|azure_bluet|lantern$|chest|cherry_leaves|ladder|iron_bars|pale_oak|cyan_stained_glass|black_stained_glass$/.test(H)&&H!=="sea_lantern"?null:be(H,Ve,k),ee=Ve.split("+")[0];if(!ze&&!ke&&T.full&&c.children.length<100&&(H==="lantern"||H==="mangrove_trapdoor"&&T.villa)){let ie=ee==="left"?.24:ee==="right"?-.24:0,J=ee==="front"?.24:ee==="back"?-.24:0,K=new ns(g);K.position.set(Re+.5+ie-te/2,de+.53,ye/2-ve-.5-J),K.scale.setScalar(H==="lantern"?1.8:2.05),K.renderOrder=9,c.add(K)}if(!yc(ae,H,Ve,(ie,J,K=0)=>je(Re+ie,de+K,ve+J),1+Re+ve*131+de*17689,Ze,T.villa,Je.size?vs(H,Ve,(ie,J)=>Je.get([Re+ie,de,ve+J].join())):""))if(H.endsWith("_slab")&&!Ve.includes("double"))ae(0,Ve.includes("top")?.5:0,0,1,Ve.includes("top")?1:.5,1);else if(H.endsWith("_stairs")){let ie=Ve.includes("top");ae(0,ie?.5:0,0,1,ie?1:.5,1),ae(ee==="right"?.5:0,ie?0:.5,ee==="back"?.5:0,ee==="left"?.5:1,ie?.5:1,ee==="front"?.5:1)}else if(H==="water"){if(je(Re,de+1,ve)!==H&&ae(0,.88,0,1,.92,1),[je(Re-1,de,ve),je(Re+1,de,ve),je(Re,de,ve-1),je(Re,de,ve+1)].some(ie=>ie!==H)){let ie=je(Re,de+1,ve)===H?1:.92;je(Re,de,ve-1)!==H&&ae(0,0,0,1,ie,.008),je(Re,de,ve+1)!==H&&ae(0,0,.992,1,ie,1),je(Re-1,de,ve)!==H&&ae(0,0,0,.008,ie,1),je(Re+1,de,ve)!==H&&ae(.992,0,0,1,ie,1)}}else if(H.endsWith("_door"))ee==="left"||ee==="right"?ae(.41,0,0,.59,1,1):ae(0,0,.41,1,1,.59);else if(H.includes("glass")){let ie=H==="cyan_stained_glass"?"#a7e9ef":"#403f44";je(Re,de+1,ve)!==H&&ae(0,.993,0,1,1,1,ie),je(Re,de-1,ve)!==H&&ae(0,0,0,1,.007,1,ie),je(Re,de,ve-1)!==H&&ae(0,0,0,1,1,.007,ie),je(Re,de,ve+1)!==H&&ae(0,0,.993,1,1,1,ie),je(Re-1,de,ve)!==H&&ae(0,0,0,.007,1,1,ie),je(Re+1,de,ve)!==H&&ae(.993,0,0,1,1,1,ie)}else H.endsWith("carpet")?ae(0,0,0,1,.065,1):ae()}if(T.villa&&T.full&&!ze&&!ke){let C=Ke.landscape=[],Re=3725,de=()=>(Re=Re*16807%2147483647,Re/2147483647);for(let ve=0;ve<510;ve++){let H=de()*78-39,Ve=de()*53-24;if(Math.abs(H)<17&&Math.abs(Ve)<16)continue;let Ae=de()<.18;for(let Ce=0;Ce<10;Ce++){let E=.14+de()*.41;C.push([H+de()*.68-.34,1+E*.5,Ve+de()*.68-.34,.055,E,.062,Ce%2?"#4e7837":"#739d40"])}Ae&&C.push([H,1.46,Ve,.31,.17,.28,ve%4?"#ffe958":"#fffdd1"])}}for(let[C,Re]of Object.entries(Ke)){let de=new zs(S,R[C],Re.length);de.castShadow=!R[C].transparent,de.receiveShadow=!R[C].transparent,de.userData.rows=Re,de.userData.pick=C!=="faint"&&C!=="landscape",de.renderOrder=C.includes("water")?1:C.includes("glass")?2:C==="rim"?3:0,Re.forEach(([ve,H,Ve,Ae,Ce,E,b],k)=>{_.position.set(ve,H,Ve),_.scale.set(Ae,Ce,E),_.updateMatrix(),de.setMatrixAt(k,_.matrix),de.setColorAt(k,new qe(b))}),a.add(de),v.push(de)}for(let C of Lu(re.filter(Re=>ec(Re)&&(!ze||ze===Re[3])),{W:te,D:ye,mark:ke}))a.add(C),v.push(C);u()}function Z(re){let{W:te,D:ue,chosen:ye,focus:Ie,mark:ze}=T;if(v=Vu(re,{W:te,D:ue,focus:Ie,mark:ze,turn:T.turn||0}),ye){let ke=new St(new Vn(1.03,1.03,1.03),new rn({color:6946765,transparent:!0,opacity:.42,depthWrite:!1}));ke.position.set(ye[0]+.5-te/2,ye[1]+.5,ue/2-ye[2]-.5),ke.userData={worn:!0,pick:!1},ke.renderOrder=4,v.push(ke)}if(!Ie&&!ze&&T.full){for(let[ke,dt,Ke,je,Fe]of re)if(/^(soul_)?lantern$/.test(je)&&c.children.length<100){let Ze=new ns(g);Ze.position.set(ke+.5-te/2,dt+.35,ue/2-Ke-.5),Ze.scale.setScalar(1.7),Ze.renderOrder=9,c.add(Ze)}}A.material.map!==pe()&&(A.material.map=pe(),A.material.color.set(hi("grass_top")),A.material.needsUpdate=!0),A.position.y=T.villa?.985:T.ground-.02,u();for(let ke of v)a.add(ke)}let ce;function pe(){if(ce)return ce;let{index:re,data:te}=nc(),ue=re.get("grass_top")*1024;return ce=new Bn(te.slice(ue,ue+1024),16,16),Object.assign(ce,{colorSpace:bt,magFilter:ht,minFilter:$t,generateMipmaps:!0,anisotropy:8,wrapS:Jn,wrapT:Jn,needsUpdate:!0}),ce.repeat.set(1400,1400),ce}ku(()=>{T&&!T.flat&&(Le(),j())});function me(){if(!T||T.flat||!t.clientWidth||!t.clientHeight)return;let re=t.clientWidth,te=t.clientHeight;(t.width!==Math.floor(re*r.getPixelRatio())||t.height!==Math.floor(te*r.getPixelRatio()))&&r.setSize(re,te,!1),l.aspect=re/te;let ue=T.villa&&T.full;l.fov=ue?2*Math.atan(te/2/(1395.7*Math.min(re/1280,te/720)))*180/Math.PI:30,l.updateProjectionMatrix();let{W:ye,H:Ie,D:ze}=T,ke=U??L,dt=new W(Math.sin(I)*Math.cos(ke),Math.sin(ke),Math.cos(I)*Math.cos(ke)),Ke=new W(Math.cos(I),0,-Math.sin(I)),je=new W().crossVectors(dt,Ke),Fe=1,Ze=O.map(([Re,de,ve])=>{let H=new W(Re-ye/2,de-Ie/2,ze/2-ve);return[H.dot(Ke),H.dot(je),H.dot(dt)]}),at=Math.tan(l.fov*Math.PI/360),Je=[0,0];for(let Re=0;Re<8;Re++){Fe=1;for(let[de,ve,H]of Ze)Fe=Math.max(Fe,H+Math.max(Math.abs(de-Je[0])/l.aspect,Math.abs(ve-Je[1]))/at*1.135);if(ue)break;for(let de of[0,1]){let ve=Ze.map(H=>(H[de]-Je[de])/(Fe-H[2]));Je[de]+=(ve.reduce((H,Ve)=>Math.max(H,Ve))+ve.reduce((H,Ve)=>Math.min(H,Ve)))/2*Fe}}let C=ue?new W(17.65-ye/2,7.176,ze/2-15.5):new W(0,Ie*.5,0).addScaledVector(Ke,Je[0]).addScaledVector(je,Je[1]);ue&&(Fe=58.091),C.addScaledVector(Ke,q).addScaledVector(je,B),l.position.copy(C).addScaledVector(dt,Fe/w),l.lookAt(C),r.render(a,l)}function j(){$||($=!0,requestAnimationFrame(()=>{$=!1,me()}))}new ResizeObserver(j).observe(t);let Te=re=>{if(T?.flat)return n.scale(re);w=Math.max(.42,Math.min(6,w*re)),j()};return t.onwheel=re=>{re.preventDefault(),Te(re.deltaY<0?1.1:1/1.1)},t.oncontextmenu=re=>re.preventDefault(),t.onpointerdown=re=>{t.setPointerCapture(re.pointerId),F=[re.clientX,re.clientY,I,U??L,q,B,re.shiftKey||re.button===2]},t.onpointermove=re=>{if(!F)return;let te=re.clientX-F[0],ue=re.clientY-F[1];if(F[6]){let ye=Math.max(T.W,T.H,T.D)/t.clientWidth/w;q=F[4]-te*ye,B=F[5]+ue*ye}else I=F[2]-te*.008,U=Math.max(.035,Math.min(1.56,F[3]+ue*.006));j()},t.onpointerup=re=>{if(F&&Math.hypot(re.clientX-F[0],re.clientY-F[1])<5){m.setFromCamera({x:re.offsetX/t.clientWidth*2-1,y:1-re.offsetY/t.clientHeight*2},l);let te=m.intersectObjects(v.filter(ue=>ue.userData.pick),!1)[0];e(te?te.object.userData.worn?te.object.userData.rows[te.faceIndex>>1]:te.object.userData.rows[te.instanceId][7]:null)}F=null},t.onpointercancel=()=>F=null,{set(re){T=re,O=Hg(re.cells),re.full&&(L=re.villa?.11635:re.H*3<Math.max(re.W,re.D)?.78:.36),t.style.display=re.flat?"none":"block",t.parentElement.classList.toggle("real",!re.flat),i.style.display=re.flat?"block":"none",re.flat?n.set(re):(Le(),j())},reset(){q=B=0,w=1,I=-.31256,U=null,n.reset(),j()},scale:Te}}export{bc as bare,Ti as color,Ao as kinds,ic as name,zu as picture,Wg as viewer,Bu as wear};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
