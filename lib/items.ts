export interface Item {
  name: string;
  c1: string;
  c2: string;
  e: boolean; // is emblem
}

const DD = 'https://ddragon.leagueoflegends.com/cdn/16.7.1/img/tft-item/';

export const ICON: Record<string, string> = {
  // Components
  'B.F. Sword':             'TFT_Item_BFSword.png',
  'Recurve Bow':            'TFT_Item_RecurveBow.png',
  'Needlessly Large Rod':   'TFT_Item_NeedlesslyLargeRod.png',
  'Tear of the Goddess':    'TFT_Item_TearOfTheGoddess.png',
  'Chain Vest':             'TFT_Item_ChainVest.png',
  'Negatron Cloak':         'TFT_Item_NegatronCloak.png',
  "Giant's Belt":           'TFT_Item_GiantsBelt.png',
  'Sparring Gloves':        'TFT_Item_SparringGloves.png',
  'Frying Pan':             'TFT_Item_FryingPan.png',
  'Spatula':                'TFT_Item_Spatula.png',
  // B.F. Sword combos
  'Deathblade':             'TFT_Item_Deathblade.png',
  'Giant Slayer':           'TFT_Item_MadredsBloodrazor.png',
  'Hextech Gunblade':       'TFT_Item_HextechGunblade.png',
  'Spear of Shojin':        'TFT_Item_SpearOfShojin.png',
  'Edge of Night':          'TFT_Item_GuardianAngel.png',
  'Bloodthirster':          'TFT_Item_Bloodthirster.png',
  "Sterak's Gage":          'TFT_Item_SteraksGage.png',
  'Infinity Edge':          'TFT_Item_InfinityEdge.png',
  'Slayer Emblem':          'TFT16_Item_SlayerEmblemItem.png',
  'Noxus Emblem':           'TFT16_Item_NoxusEmblemItem.png',
  // Recurve Bow combos
  'Red Buff':               'TFT_Item_RapidFireCannon.png',
  "Guinsoo's Rageblade":    'TFT_Item_GuinsoosRageblade.png',
  'Void Staff':             'TFT_Item_StatikkShiv.png',
  "Titan's Resolve":        'TFT_Item_TitansResolve.png',
  "Kraken's Fury":          'TFT_Item_RunaansHurricane.png',
  "Nashor's Tooth":         'TFT_Item_Leviathan.png',
  'Last Whisper':           'TFT_Item_LastWhisper.png',
  'Quickstriker Emblem':    'TFT16_Item_RapidfireEmblemItem.png',
  'Void Emblem':            'TFT16_Item_VoidEmblemItem.png',
  // Needlessly Large Rod combos
  "Rabadon's Deathcap":     'TFT_Item_RabadonsDeathcap.png',
  "Archangel's Staff":      'TFT_Item_ArchangelsStaff.png',
  'Crownguard':             'TFT_Item_Crownguard.png',
  'Ionic Spark':            'TFT_Item_IonicSpark.png',
  'Morellonomicon':         'TFT_Item_Morellonomicon.png',
  'Jeweled Gauntlet':       'TFT_Item_JeweledGauntlet.png',
  'Arcanist Emblem':        'TFT16_Item_SorcererEmblemItem.png',
  'Ionia Emblem':           'TFT16_Item_IoniaEmblemItem.png',
  // Tear of the Goddess combos
  'Blue Buff':              'TFT_Item_BlueBuff.png',
  "Protector's Vow":        'TFT_Item_FrozenHeart.png',
  'Adaptive Helm':          'TFT_Item_AdaptiveHelm.png',
  'Spirit Visage':          'TFT_Item_Redemption.png',
  'Hand of Justice':        'TFT_Item_UnstableConcoction.png',
  'Invoker Emblem':         'TFT16_Item_InvokerEmblemItem.png',
  'Bilgewater Emblem':      'TFT16_Item_BilgewaterEmblemItem.png',
  // Chain Vest combos
  'Bramble Vest':           'TFT_Item_BrambleVest.png',
  'Gargoyle Stoneplate':    'TFT_Item_GargoyleStoneplate.png',
  'Sunfire Cape':           'TFT_Item_RedBuff.png',
  'Steadfast Heart':        'TFT_Item_NightHarvester.png',
  'Defender Emblem':        'TFT16_Item_DefenderEmblemItem.png',
  'Demacia Emblem':         'TFT16_Item_DemaciaEmblemItem.png',
  // Negatron Cloak combos
  "Dragon's Claw":          'TFT_Item_DragonsClaw.png',
  'Evenshroud':             'TFT_Item_SpectralGauntlet.png',
  'Quicksilver':            'TFT_Item_Quicksilver.png',
  'Juggernaut Emblem':      'TFT16_Item_JuggernautEmblemItem.png',
  'Yordle Emblem':          'TFT16_Item_YordleEmblemItem.png',
  // Giant's Belt combos
  "Warmog's Armor":         'TFT_Item_WarmogsArmor.png',
  "Striker's Flail":        'TFT_Item_PowerGauntlet.png',
  'Bruiser Emblem':         'TFT16_Item_BrawlerEmblemItem.png',
  'Freljord Emblem':        'TFT16_Item_FreljordEmblemItem.png',
  // Sparring Gloves combos
  "Thief's Gloves":         'TFT_Item_ThiefsGloves.png',
  'Executioner Emblem':     'TFT15_Item_DestroyerEmblemItem.png',
  'Zaun Emblem':            'TFT16_Item_ZaunEmblemItem.png',
  // Frying Pan combos
  "Tactician's Shield":     'TFT_Item_TacticiansScepter.png',
  "Tactician's Cape":       'TFT_Item_TacticiansRing.png',
  // Spatula combos
  "Tactician's Crown":      'TFT_Item_ForceOfNature.png',
};

export function iconUrl(name: string): string | null {
  const f = ICON[name];
  return f ? DD + f : null;
}

export const ITEMS: Item[] = [
  // B.F. Sword
  { name: 'Deathblade',           c1: 'B.F. Sword',           c2: 'B.F. Sword',           e: false },
  { name: 'Giant Slayer',         c1: 'B.F. Sword',           c2: 'Recurve Bow',           e: false },
  { name: 'Hextech Gunblade',     c1: 'B.F. Sword',           c2: 'Needlessly Large Rod',  e: false },
  { name: 'Spear of Shojin',      c1: 'B.F. Sword',           c2: 'Tear of the Goddess',   e: false },
  { name: 'Edge of Night',        c1: 'B.F. Sword',           c2: 'Chain Vest',            e: false },
  { name: 'Bloodthirster',        c1: 'B.F. Sword',           c2: 'Negatron Cloak',        e: false },
  { name: "Sterak's Gage",        c1: 'B.F. Sword',           c2: "Giant's Belt",          e: false },
  { name: 'Infinity Edge',        c1: 'B.F. Sword',           c2: 'Sparring Gloves',       e: false },
  { name: 'Slayer Emblem',        c1: 'B.F. Sword',           c2: 'Frying Pan',            e: true  },
  { name: 'Noxus Emblem',         c1: 'B.F. Sword',           c2: 'Spatula',               e: true  },
  // Recurve Bow
  { name: 'Red Buff',             c1: 'Recurve Bow',           c2: 'Recurve Bow',           e: false },
  { name: "Guinsoo's Rageblade",  c1: 'Recurve Bow',           c2: 'Needlessly Large Rod',  e: false },
  { name: 'Void Staff',           c1: 'Recurve Bow',           c2: 'Tear of the Goddess',   e: false },
  { name: "Titan's Resolve",      c1: 'Recurve Bow',           c2: 'Chain Vest',            e: false },
  { name: "Kraken's Fury",        c1: 'Recurve Bow',           c2: 'Negatron Cloak',        e: false },
  { name: "Nashor's Tooth",       c1: 'Recurve Bow',           c2: "Giant's Belt",          e: false },
  { name: 'Last Whisper',         c1: 'Recurve Bow',           c2: 'Sparring Gloves',       e: false },
  { name: 'Quickstriker Emblem',  c1: 'Recurve Bow',           c2: 'Frying Pan',            e: true  },
  { name: 'Void Emblem',          c1: 'Recurve Bow',           c2: 'Spatula',               e: true  },
  // Needlessly Large Rod
  { name: "Rabadon's Deathcap",   c1: 'Needlessly Large Rod',  c2: 'Needlessly Large Rod',  e: false },
  { name: "Archangel's Staff",    c1: 'Needlessly Large Rod',  c2: 'Tear of the Goddess',   e: false },
  { name: 'Crownguard',           c1: 'Needlessly Large Rod',  c2: 'Chain Vest',            e: false },
  { name: 'Ionic Spark',          c1: 'Needlessly Large Rod',  c2: 'Negatron Cloak',        e: false },
  { name: 'Morellonomicon',       c1: 'Needlessly Large Rod',  c2: "Giant's Belt",          e: false },
  { name: 'Jeweled Gauntlet',     c1: 'Needlessly Large Rod',  c2: 'Sparring Gloves',       e: false },
  { name: 'Arcanist Emblem',      c1: 'Needlessly Large Rod',  c2: 'Frying Pan',            e: true  },
  { name: 'Ionia Emblem',         c1: 'Needlessly Large Rod',  c2: 'Spatula',               e: true  },
  // Tear of the Goddess
  { name: 'Blue Buff',            c1: 'Tear of the Goddess',   c2: 'Tear of the Goddess',   e: false },
  { name: "Protector's Vow",      c1: 'Tear of the Goddess',   c2: 'Chain Vest',            e: false },
  { name: 'Adaptive Helm',        c1: 'Tear of the Goddess',   c2: 'Negatron Cloak',        e: false },
  { name: 'Spirit Visage',        c1: 'Tear of the Goddess',   c2: "Giant's Belt",          e: false },
  { name: 'Hand of Justice',      c1: 'Tear of the Goddess',   c2: 'Sparring Gloves',       e: false },
  { name: 'Invoker Emblem',       c1: 'Tear of the Goddess',   c2: 'Frying Pan',            e: true  },
  { name: 'Bilgewater Emblem',    c1: 'Tear of the Goddess',   c2: 'Spatula',               e: true  },
  // Chain Vest
  { name: 'Bramble Vest',         c1: 'Chain Vest',            c2: 'Chain Vest',            e: false },
  { name: 'Gargoyle Stoneplate',  c1: 'Chain Vest',            c2: 'Negatron Cloak',        e: false },
  { name: 'Sunfire Cape',         c1: 'Chain Vest',            c2: "Giant's Belt",          e: false },
  { name: 'Steadfast Heart',      c1: 'Chain Vest',            c2: 'Sparring Gloves',       e: false },
  { name: 'Defender Emblem',      c1: 'Chain Vest',            c2: 'Frying Pan',            e: true  },
  { name: 'Demacia Emblem',       c1: 'Chain Vest',            c2: 'Spatula',               e: true  },
  // Negatron Cloak
  { name: "Dragon's Claw",        c1: 'Negatron Cloak',        c2: 'Negatron Cloak',        e: false },
  { name: 'Evenshroud',           c1: 'Negatron Cloak',        c2: "Giant's Belt",          e: false },
  { name: 'Quicksilver',          c1: 'Negatron Cloak',        c2: 'Sparring Gloves',       e: false },
  { name: 'Juggernaut Emblem',    c1: 'Negatron Cloak',        c2: 'Frying Pan',            e: true  },
  { name: 'Yordle Emblem',        c1: 'Negatron Cloak',        c2: 'Spatula',               e: true  },
  // Giant's Belt
  { name: "Warmog's Armor",       c1: "Giant's Belt",          c2: "Giant's Belt",          e: false },
  { name: "Striker's Flail",      c1: "Giant's Belt",          c2: 'Sparring Gloves',       e: false },
  { name: 'Bruiser Emblem',       c1: "Giant's Belt",          c2: 'Frying Pan',            e: true  },
  { name: 'Freljord Emblem',      c1: "Giant's Belt",          c2: 'Spatula',               e: true  },
  // Sparring Gloves
  { name: "Thief's Gloves",       c1: 'Sparring Gloves',       c2: 'Sparring Gloves',       e: false },
  { name: 'Executioner Emblem',   c1: 'Sparring Gloves',       c2: 'Frying Pan',            e: true  },
  { name: 'Zaun Emblem',          c1: 'Sparring Gloves',       c2: 'Spatula',               e: true  },
  // Frying Pan
  { name: "Tactician's Shield",   c1: 'Frying Pan',            c2: 'Frying Pan',            e: false },
  { name: "Tactician's Cape",     c1: 'Frying Pan',            c2: 'Spatula',               e: true  },
  // Spatula
  { name: "Tactician's Crown",    c1: 'Spatula',               c2: 'Spatula',               e: true  },
];

export const COMP_ORDER = [
  'B.F. Sword',
  'Recurve Bow',
  'Needlessly Large Rod',
  'Tear of the Goddess',
  'Chain Vest',
  'Negatron Cloak',
  "Giant's Belt",
  'Sparring Gloves',
  'Frying Pan',
  'Spatula',
];

export const QUIPS_OK  = ['WELL FORGED', 'SHARP MIND', 'NICE RECALL', 'ON TARGET', 'KEEP IT UP'];
export const QUIPS_BAD = ['STUDY MORE', 'BACK TO THE FORGE', 'NOT QUITE', 'REMEMBER THIS ONE'];
