/* Game skill/trait icon names verified against each exact Season 2 form. */
(()=>{
 const files='FCommon_10053 FCommon_10194 FSpecial_10383 FSpecial_10403 FSpecial_10423 FSpecial_10424 FSpecial_10443 FSpecial_10463 FSpecial_10543 FSpecial_10593 FSpecial_10613 FSpecial_10623 FSpecial_10633 FSpecial_10643 FSpecial_10663 FSpecial_10664 FSpecial_10673 FSpecial_10674 FSpecial_10683 SDark_2 SDark_BigFountain SDark_Coin SDark_CoralClump SDark_Inspire SDark_Nut SDark_PawneyEx02 SDark_PotBuilt SDark_Steal SDark_Stomp SDark_Throw SElectric_ChargeSmash SElectric_GhostStep SFire_2 SFire_Bullet01 SFire_ChargeSmash SFire_Ex01 SFire_HeatWave SFire_Punch01 SFire_Shield SFire_Shot01 SFire_Stomp SFire_TackleUp SFire_TrainBullet SFire_TrainEx SFire_TrainRotate SFire_TrainSmash SFire_Volcano SHoly_Dash SHoly_GhostStep SHoly_HolyOrb_01 SIce_2 SIce_ArcAttack SIce_BigFountain SIce_BulletPunch SIce_FallDown SIce_Gather SIce_Ghost SIce_GhostDance SIce_GhostEx SIce_GhostStep SIce_Heal SIce_Hook SIce_IceEX SIce_IceField SIce_IceOrb_01 SIce_IceSpike SIce_IceSurf SIce_ShieldEx SIce_Slam SIce_SmashGround SIce_SpringBurst SIce_SpringPunch SIce_SpringSmash SIce_Throw SIce_Throw_01 SIce_Wave SRock_10383Ex SRock_2 SRock_Boundary SRock_BulletPunch SRock_Confine SRock_CoralClump SRock_Gather SRock_Greed SRock_Hook SRock_PotBuilt SRock_PotCut SRock_PotEX SRock_PotSweep SRock_Raid01 SRock_Reinforce SRock_Shock SRock_Smash SRock_Spikeweed SRock_Stomp SRock_SummonCrab SRock_Throw SWater_2 SWater_ArcAttack SWater_BigBubble SWater_BirdBubble SWater_BlackBox SWater_BubbleEx SWater_BubbleSlap SWater_Counter_01 SWater_Dash SWater_Field SWater_Gramophone SWater_Kick SWater_NoteBall SWater_Overload SWater_Rubdown SWater_Shower SWater_Slap SWater_Stomp SWater_Wave SWater_WavePuddle SWater_Wave_01 SWind_1 SWind_2 SWind_ArcAttack SWind_ChainSlash SWind_Counter SWind_Counter_Break SWind_Flip SWind_Nut SWind_Sonar SWind_SonarEx SWind_WindShield'.split(' ').map(x=>'UI_'+(x[0]==='F'?'Feature_':'Skillicon_')+x.slice(1)+'.webp');
 const forms=[
  "frostwingel-prismana ward:5 attack:1e iceburst:1t barrage:1s whiteout:1r chilling-light:1d squall:1q",
  "malevsera-prismana streak:4 attack:1e claws:1l unmasked:1k fiendish:1n halo:1c verdict:1m",
  "scrubbit-prismana sludge:8 attack:2p kicks:30 leaf-strike:2x baths:33 lumin:1b shockwave:34",
  "squashel-prismana raging:0 attack:w fruit:x tail:11 fists:13 emberfruit:x rush:z",
  "eklue-prismana storm:6 attack:3b arc:3c detect:3i tactical:3g shadow:r target:3j",
  "wavwal-prismana current:7 attack:1e slam:1x tusks:1u snap:23 silence:1x weather:1v",
  "streap-prismana furnace:g attack:w cinder:19 orb:16 trail:18 dazzling:15 rush:17",
  "jartillary-prismana assembly:f attack:25 shards:2e mudfist:2g pottery:2d dark-pot:q cannon:2f",
  "stashix-prismana gold:i attack:25 coin:2b make-way:2m quarter:2h full-speed:14 all-hands:2n",
  "stromp-prismana spin:h attack:w waves:10 ram:y fountain:12 thunder:u eruption:1a",
  "frostwingel-basic ward:5 attack:1e iceburst:1t barrage:1s whiteout:1r squall:1q",
  "malevsera-basic streak:4 attack:1e claws:1l unmasked:1k fiendish:1n verdict:1m",
  "wavwal-basic current:7 attack:1e slam:1x tusks:1u snap:23 weather:1v",
  "jartillary-basic assembly:f attack:25 shards:2e mudfist:2g pottery:2d cannon:2f",
  "streap-basic furnace:g attack:w cinder:19 orb:16 trail:18 rush:17",
  "stromp-basic spin:h attack:w waves:10 ram:y fountain:12 eruption:1a",
  "stashix-basic gold:i attack:25 coin:2b make-way:2m quarter:2h all-hands:2n",
  "jargoyle-basic shards:e attack:25 piece:2i blow:2j grapple:2c cover:26",
  "tempelody-basic echo:d attack:2p response:31 undertow:39 riff:2z old-times:2y",
  "malevsera-seacliff trait:4 attack:1e claws-out:1l unmasked:1k fiendish-hustle:1n volt-hustle:v ultimate:1m",
  "wavwal-tempest trait:7 attack:1e slam-shut:1x tusks-first:1u sand-surge:2l cold-snap:23 ultimate:1v",
  "tempelody-coraldune trait:d attack:2p call-and-response:31 undertow:39 rippling-riff:2z breaking-wave:38 ultimate:2y",
  "jargoyle-snowfield trait:e attack:25 every-piece-counts:2i jarring-blow:2j grapple-and-go:2c freezing-grapple:1p ultimate:26",
  "stashix-coraldune trait:i attack:25 coin-swipe:2b make-way:2m no-quarter:2h rock-the-reef:36 ultimate:2n",
  "stashix-nighttime trait:i attack:25 coin-swipe:2b make-way:2m no-quarter:2h youve-been-warned:s ultimate:2n",
  "coraliz-grotto trait:2 attack:25 coral-spike-growth:2k coral-thicket:29 quicksand-trap:28 shadow-trap:m coral-prison:24",
  "jabster-reefspire trait:3 attack:1e spring-fist:1z spring-combo:1h springloaded-hammer-strike:20 rockbreaker-spring-fist:27 icebreaker-shatter-punch:1y",
  "eklue-snowfield trait:6 attack:3b arc-strike:3c detect-weakness:3i tactical-kick:3g ice-arc-strike:1f target-weakness:3j",
  "eklue-coastal trait:6 attack:3b arc-strike:3c detect-weakness:3i tactical-kick:3g water-arc-strike:2q target-weakness:3j",
  "squashel-valley trait:0 attack:w fruit-shot:x shadow-fruit-shot:o heavy-tail-strike:11 blazing-fist-barrage:13 blazing-rush:z",
  "squashel-coastal trait:0 attack:w fruit-shot:x windfruit-toss:3h heavy-tail-strike:11 blazing-fist-barrage:13 blazing-rush:z",
  "sugarslime-mountain trait:9 attack:1e sugary-gravity:1j sludge-vortex:2a sugar-rush-tackle:1w enthusiastic-feeding:21 sugary-downpour:1i",
  "sugarslime-springwater trait:9 attack:1e sugary-gravity:1j sugar-rush-tackle:1w enthusiastic-feeding:21 salt-vortex:1o sugary-downpour:1i",
  "buffby-valley trait:a attack:3b mighty-boulder-toss:3d bee-powered-tackle:3e gale-force:3f majestic-stance:3k super-mega-spin-bee:3a",
  "buffby-springwater trait:a attack:3b mighty-boulder-toss:3d bee-powered-tackle:3e raging-tide-ram:2w majestic-stance:3k super-mega-spin-bee:3a",
  "gachapus-coastal trait:b attack:2p rigged-draw:2t bubble-barrage:2v enhanced-bubble:2r warning-bubble:2r super-jackpot:2u",
  "pouchwisp-coraldune trait:c attack:j coin-boost:l showhand:t boulder-toss:2o gold-siphon-nali:p golden-patronage:n",
  "pouchwisp-snowfield trait:c attack:j coin-boost:l showhand:t chilling-gale-toss:22 gold-siphon-nali:p golden-patronage:n",
  "dewple-snowfield trait:1 attack:2p tide-resonance:37 whirlpool-dewdrop:2s current-jet:35 iceburst-droplet:1g super-water-overload:32",
  "dewple-coastal trait:1 attack:2p tide-resonance:37 whirlpool-dewdrop:2s current-jet:35 darktide-dewdrop:k super-water-overload:32"
 ];
 const icons=Object.create(null);
 for(const row of forms){
  const [p,...skills]=row.split(' ');
  for(const entry of skills){const [id,i]=entry.split(':');icons[p+'-'+id]=files[parseInt(i,36)];}
 }
 globalThis.ANIIMO_S2_SKILL_ICONS=Object.freeze(icons);
})();
