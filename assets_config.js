/**
 * ============================================================================
 * DSE 公民與社會發展科 RPG 闖關系統 — 全域設定與換膚素材表 (assets_config.js)
 * ============================================================================
 */

(function (global) {
  "use strict";

  const GAME_RULES = {
    maxHearts: 10,

    // 10 顆心歸零時：直接扣 2000 分重生，並補回 10 顆心
    reviveOnZeroHearts: true,
    zeroHeartPenalty: 2000,
    zeroHeartReviveHearts: 10,

    // 保留既有欄位相容
    reviveCost: 2000,
    reviveHearts: 10,

    // 單關分數上限保護
    maxStageScore: 4000,

    // 白金章條件：完整 4 關連戰、零扣心、4 關合計使用道具不超過 3 次
    platinumRule: {
      requireFullCampaign: true,
      requireZeroHeartLoss: true,
      maxItems: 3
    },

    // 4 關總計獎盃門檻
    trophies: [
      { id: "bronze", name: "銅盃見習生", short: "銅盃", icon: "🥉", minScore: 8200,  spins: 1, color: "#cd7f32" },
      { id: "silver", name: "銀盃魔導師", short: "銀盃", icon: "🥈", minScore: 10200, spins: 2, color: "#c0c8d8" },
      { id: "gold",   name: "金盃大賢者", short: "金盃", icon: "🥇", minScore: 12000, spins: 3, color: "#ffd54f" }
    ],

    // 各關卡計分與扣心參數（道具只扣分、不扣心）
    scoring: {
      wrongPenaltyDefault: 320,
      wrongHeartsDefault: 1,

      trees: {
        targetStageScore: 3200,
        perAppleScore: 160,
        perfectTreeBonus: 240,
        wrongApplePenalty: 320,
        wrongHearts: 1,
        hintGlowCost: 100
      },
      tetris: {
        targetStageScore: 3200,
        maxStageScore: 3800,
        baseScore: 150,
        comboBonusStep: 15,
        comboBonusCap: 60,
        cascadeBonusStep: 60,
        purifyBonus: 120,
        wrongPenalty: 120,
        wrongHearts: 1
      },
      wordsearch: {
        targetStageScore: 3200,
        maxStageScore: 4000,
        baseWordScore: 260,
        comboBonusStep: 15,
        comboBonusCap: 60,
        fastBonus: 40,
        resonanceBonus: 60,
        wrongPenalty: 320,
        wrongHearts: 1,
        starHintCost: 500,
        declutterCost: 300,
        shuffleCost: 150
      },
      mole: {
        targetStageScore: 3400,
        baseScore: 90,
        comboBonusStep: 10,
        feverBonus: 15,
        goldCritMult: 1.2,
        wrongPenalty: 320,
        wrongHearts: 1
      },
      runner: {
        targetStageScore: 3200,
        baseGateScore: 180,
        orbScore: 40,
        wrongPenalty: 320,
        wrongHearts: 1
      },
      bubble: {
        targetStageScore: 3400,
        maxStageScore: 4000,
        basePopScore: 70,
        comboBonusStep: 10,
        comboBonusCap: 60,
        shieldBreakBonus: 100,
        rainbowBonus: 60,
        sonarBonus: 150,
        wrongPenalty: 100,
        wrongHearts: 1
      },
      memory: {
        targetStageScore: 3200,
        baseMatchScore: 360,
        runeBonus: 120,
        matchRevealAllSeconds: 4,
        peekFourCost: 100,
        directRevealCost: 150,
        missToleranceBeforeHeartLoss: 1,
        wrongHearts: 1,
        autoDeductOnMistake: false
      },
      bridge: {
        targetStageScore: 3200,
        baseSlabScore: 380,
        firstTryCapScore: 3000,
        wrongPenalty: 320,
        wrongHearts: 1
      },
      slash: {
        targetStageScore: 4000,
        maxPerfectScore: 4000,
        coreCount: 3,
        coreSlashScore: 600,
        baseSliceScore: 80,
        comboBonusPerStep: 10,
        comboBonusCap: 40,
        stageClearBonus: 600,
        wrongPenalty: 300,
        wrongHearts: 1
      }
    },

    modules: {
      trees:      { stage: 1, file: "stage1_trees_v3.html",      name: "魔法蘋果樹",   subtitle: "概念分類掛果",   icon: "🌳", tip: "挑選正確要點掛上樹冠，剔除干擾毒蘋果！" },
      tetris:     { stage: 1, file: "stage1_tetris_v4.html",     name: "魔導方塊分流", subtitle: "四槽歸類連消",   icon: "🧱", tip: "將下墜詞條分流至正確分類槽，觸發同槽連消！" },
      wordsearch: { stage: 1, file: "stage1_wordsearch_v2.html", name: "魔導字海尋詞", subtitle: "10×10 連線尋詞", icon: "🔍", tip: "在字海矩陣中滑動連線，找出核心專有名詞！" },
      mole:       { stage: 2, file: "stage2_mole_v5.html",       name: "舉牌怪獸打擊", subtitle: "快眼辨錯擊破",   icon: "🔨", tip: "專打舉著「錯誤概念」的怪獸，放過正確概念！" },
      runner:     { stage: 2, file: "stage2_runner_v3.html",     name: "魔導雲端辨識", subtitle: "雲端概念極速辨識", icon: "☁️", tip: "左右切道辨識正確雲端知識閘門，閃避干擾雷擊與迷霧！" },
      bubble:     { stage: 2, file: "stage_bubble_v4.html",      name: "深海泡泡爆破", subtitle: "戳破正解破盾",   icon: "🫧", tip: "戳破正確泡泡並驅散水母，小心別漏掉正解！" },
      memory:     { stage: 3, file: "stage3_memory.html",        name: "16 格魔導翻牌", subtitle: "概念釋義配對",  icon: "🃏", tip: "記住牌面位置，配對核心概念與對應釋義！" },
      bridge:     { stage: 3, file: "stage3_bridge_v4.html",     name: "魔導峽谷造橋", subtitle: "短文章結構排句", icon: "🌉", tip: "將 5 塊論證石板依考評局結構排滿橋面再過橋！" },
      slash:      { stage: 4, file: "stage_slash_v2.html",       name: "魔法水晶斬",   subtitle: "大魔王終極決戰", icon: "⚔️", tip: "滑動斬碎正確水晶、打斷魔王蓄力，完成 3 核心 9 連斬破盾！" }
    },

    rounds: [
      { round: 1, label: "第 1 輪：初階啟蒙", stages: ["trees", "mole", "memory", "slash"] },
      { round: 2, label: "第 2 輪：進階實戰", stages: ["tetris", "runner", "bridge", "slash"] },
      { round: 3, label: "第 3 輪：大師精通", stages: ["wordsearch", "bubble", "bridge", "slash"] }
    ]
  };

  const GAME_ASSETS = {
    shared: {
      hudTopBarBg:          "./assets/shared/ui_hud-topbar-bg.png",
      heartsFrame:          "./assets/shared/ui_hearts-frame.png",
      scoreFrame:           "./assets/shared/ui_score-frame.png",
      battleFrame:          "",
      rewardModalFrame:     "./assets/images/ui/reward_modal_frame.png",
      victoryBannerFrame:   "./assets/shared/victory_banner_frame.png",
      victoryCelebrateIcon: "./assets/shared/victory_celebrate_icon.png",
      victoryStage1To3Icon: "./assets/shared/victory_stage_1_3.png",
      victoryStage4Icon:    "./assets/shared/victory_stage_4.png",
      confirmDialogFrame:     "./assets/images/ui/confirm_dialog_frame.png",
      witchConfirmPracticeEnd: "./assets/images/ui/witch_confirm_practice_end.png",
      witchConfirmReplay:     "./assets/images/ui/witch_confirm_replay.png",
      witchConfirmHome:       "./assets/images/ui/witch_confirm_home.png",

      btnReplay:        "./assets/shared/btn_replay.png",
      btnRecord:        "./assets/shared/btn_record.png",
      btnHome:          "./assets/shared/btn_home.png",
      btnAudioOn:       "./assets/shared/btn_audio-on.png",
      btnAudioOff:      "./assets/shared/btn_audio-off.png",

      heartFull:        "./assets/shared/icon_heart-full.png",
      heartEmpty:       "./assets/shared/icon_heart-empty.png",

      trophyBronze:     "./assets/shared/trophy_bronze.gif",
      trophySilver:     "./assets/shared/trophy_silver.gif",
      trophyGold:       "./assets/shared/trophy_gold.gif",

      comboGifs: {
        1:         "./assets/shared/combo/combo_1.gif",
        2:         "./assets/shared/combo/combo_2.gif",
        3:         "./assets/shared/combo/combo_3.gif",
        4:         "./assets/shared/combo/combo_4.gif",
        5:         "./assets/shared/combo/combo_5.gif",
        6:         "./assets/shared/combo/combo_6.gif",
        7:         "./assets/shared/combo/combo_7.gif",
        8:         "./assets/shared/combo/combo_8.gif",
        9:         "./assets/shared/combo/combo_9.gif",
        brilliant: "./assets/shared/combo/combo_brilliant.gif"
      },

      fxHeal:           "",
      fxHeartLoss:      "",
      bannerVictory:    "",
      bannerDefeat:     ""
    },

    defaults: {
      witchIdle:   "./assets/sprites/witch_idle.gif",
      witchWalk:   "./assets/sprites/witch_walk.gif",
      witchHurt:   "./assets/sprites/witch_hurt.gif",
      witchWave:   "./assets/fx/witch_wave.gif",
      monsterWave: "./assets/fx/monster_wave.gif"
    },

    lobby: {
      homeBg:           "./assets/images/ui/home_bg.png",
      titleBg:          "./assets/images/ui/home_bg.png",
      homeLogo:         "./assets/images/ui/home_logo.png",
      homeCardStart:    "./assets/images/ui/home_card_start.png",
      homeCardRecords:  "./assets/images/ui/home_card_records.png",
      homeCardPractice: "./assets/images/ui/home_card_practice.png",

      homeIconStart:    "./assets/images/ui/btn_icon_start.png",
      homeIconRecords:  "./assets/images/ui/btn_icon_records.png",
      homeIconPractice: "./assets/images/ui/btn_icon_practice.png",

      stageIntroBg:     "./assets/images/ui/stage_intro_bg.png",
      prepBg:           "./assets/images/ui/stage_intro_bg.png",
      stageIntroPanel:  "./assets/images/ui/stage_intro_panel.png",

      reviveModalBg:    "./assets/images/ui/revive_modal_bg.png",
      reviveHeartIcon:  "./assets/images/ui/revive_heart_icon.png",

      confirmDialogFrame:     "./assets/images/ui/confirm_dialog_frame.png",
      witchConfirmPracticeEnd: "./assets/images/ui/witch_confirm_practice_end.png",
      witchConfirmReplay:     "./assets/images/ui/witch_confirm_replay.png",
      witchConfirmHome:       "./assets/images/ui/witch_confirm_home.png",

      recordsBg:         "./assets/images/ui/records_bg.png",
      recordsPanelFrame: "./assets/images/ui/records_panel_frame.png",
      lobbyHeaderFrame:  "./assets/images/ui/lobby_header_frame.png",

      theme1CardFrame:  "./assets/images/ui/theme1_card_frame.png",
      theme2CardFrame:  "./assets/images/ui/theme2_card_frame.png",
      theme3CardFrame:  "./assets/images/ui/theme3_card_frame.png",
      tenStarStamp:     "./assets/images/ui/ten_star_stamp.png",
      platinumStamp:    "./assets/images/ui/platinum_stamp.png",

      practiceRightPanelBg:   "./assets/images/ui/practice_right_panel_bg.png",
      practiceMinigameCardBg: "./assets/images/ui/minigame_card_frame.png",
      cloudIcon:              "",

      resultBg:         "./assets/images/ui/result_bg.png",
      resultPanelFrame: "./assets/images/ui/result_panel_frame.png",
      rewardModalFrame: "./assets/images/ui/reward_modal_frame.png",

      trophies: {
        bronze: "./assets/shared/trophy_bronze.gif",
        silver: "./assets/shared/trophy_silver.gif",
        gold:   "./assets/shared/trophy_gold.gif"
      }
    },

    stages: {
      trees: {
        boxBg:       "./assets/bg/stage1_apple_box_bg.png",
        pageBg:      "./assets/bg/stage1_apple_page_bg.png",
        leftBg:      "./assets/bg/stage1_apple_left_bg.png",
        rightBg:     "./assets/bg/stage1_apple_right_bg.png",
        monsterIdle: "./assets/sprites/monster_apple.gif",
        monsterHurt: "./assets/sprites/monster_apple_hurt.gif",
        monsterWave: "./assets/fx/monster_apple_wave.gif",
        trees: [
          "./assets/trees/img/tree_trunk_01.png",
          "./assets/trees/img/tree_trunk_02.png",
          "./assets/trees/img/tree_trunk_03.png",
          "./assets/trees/img/tree_trunk_04.png"
        ],
        labelPlate:  "./assets/trees/img/tree_label_plate.png",
        basketEmpty: "./assets/trees/img/basket_empty.png",
        basketFull:  "./assets/trees/img/basket_full.png",
        basketBg:    "./assets/trees/img/basket_empty.png",
        apples: {
          normal:   "./assets/trees/img/apple_normal.png",
          locked:   "./assets/trees/img/apple_locked.png",
          hintGood: "./assets/trees/img/apple_hint_good.png",
          hintBad:  "./assets/trees/img/apple_hint_bad.png"
        },
        items: {
          hintGlow:    "./assets/trees/img/item_hint_glow.png",
          recallApple: "./assets/trees/img/item_recall_apple.png"
        }
      },
      tetris: {
        boxBg:       "./assets/bg/stage1_tetris_box_bg.png",
        pageBg:      "./assets/bg/stage1_tetris_page_bg.png",
        monsterIdle: "./assets/sprites/monster_tetris_idle.gif",
        monsterHurt: "./assets/sprites/monster_tetris_hurt.gif",
        btn: {
          moveLeft:  "./assets/tetris/img/btn_stage1-move-left.png",
          moveRight: "./assets/tetris/img/btn_stage1-move-right.png",
          hardDrop:  "./assets/tetris/img/btn_stage1-hard-drop.png"
        },
        bins: [
          "./assets/tetris/img/bin_01.png",
          "./assets/tetris/img/bin_02.png",
          "./assets/tetris/img/bin_03.png",
          "./assets/tetris/img/bin_04.png"
        ],
        items: {
          eliminateCol: "./assets/tetris/img/item_stage1-eliminate.png",
          shield:       "./assets/tetris/img/item_stage1-shield.png"
        },
        blocks: {
          normal:   "./assets/tetris/img/block_normal.png",
          dead:     "./assets/tetris/img/block_dead.png",
          double2x: "./assets/tetris/img/block_double2x.png",
          mist:     "./assets/tetris/img/block_mist.png"
        }
      },
      wordsearch: {
        boxBg:          "./assets/bg/stage1_wordsearch_box_bg.png",
        pageBg:         "./assets/bg/stage1_wordsearch_page_bg.png",
        gridBg:         "./assets/bg/stage1_wordsearch_grid_bg.png",
        rightBg:        "./assets/bg/stage1_wordsearch_right_bg.png",
        clueFrame:      "./assets/wordsearch/img/clue_frame.png",
        clueFrameFound: "./assets/wordsearch/img/clue_frame_found.png",
        monsterIdle:    "./assets/sprites/monster_wordsearch.gif",
        monsterHurt:    "./assets/sprites/monster_wordsearch_hurt.gif",
        monsterWave:    "./assets/fx/monster_wordsearch_wave.gif",
        items: {
          starHint:  "./assets/wordsearch/img/item_star-hint.png",
          declutter: "./assets/wordsearch/img/item_declutter.png",
          shuffle:   "./assets/wordsearch/img/item_shuffle.png"
        }
      },
      mole: {
        boxBg:       "./assets/bg/stage2_mole_box_bg.png",
        pageBg:      "./assets/bg/stage2_mole_page_bg.png",
        monsterIdle: "./assets/sprites/monster_mole.gif",
        monsterHurt: "./assets/sprites/monster_mole_hurt.gif",
        monsterWave: "./assets/fx/monster_mole_wave.gif",
        sprites: {
          holeImg: "./assets/sprites/mole_hole.png",
          moleNormalList: [
            "./assets/sprites/mole_normal_1.png",
            "./assets/sprites/mole_normal_2.png",
            "./assets/sprites/mole_normal_3.png",
            "./assets/sprites/mole_normal_4.png",
            "./assets/sprites/mole_normal_5.png"
          ],
          moleHitList: [
            "./assets/sprites/mole_hit_1.png",
            "./assets/sprites/mole_hit_2.png",
            "./assets/sprites/mole_hit_3.png"
          ],
          moleTauntList: [
            "./assets/sprites/mole_taunt_1.png",
            "./assets/sprites/mole_taunt_2.png",
            "./assets/sprites/mole_taunt_3.png",
            "./assets/sprites/mole_taunt_4.png"
          ]
        }
      },
      runner: {
        boxBg:       "./assets/bg/stage2_runner_box_bg.png",
        pageBg:      "./assets/bg/stage2_runner_page_bg.png",
        monsterIdle: "./assets/sprites/monster_runner.gif",
        monsterHurt: "./assets/sprites/monster_runner_hurt.gif",
        sprites: {
          runnerBoss: "./assets/sprites/runner_boss.gif",
          runnerHero: "./assets/sprites/runner_hero.gif"
        }
      },
      bubble: {
        boxBg:       "./assets/bg/stage2_bubble_box_bg.png",
        pageBg:      "./assets/bg/stage2_bubble_page_bg.png",
        monsterIdle: "./assets/sprites/box_jellyfish_idle.gif",
        monsterHurt: "./assets/sprites/box_jellyfish_hurt.gif",
        monsterWave: "./assets/fx/bubble_monster_wave.gif",
        monsterAttack: {
          waveGif: "./assets/fx/bubble_monster_wave.gif",
          color: "#fb7185",
          badge: "🪼 水母反擊",
          shake: true
        },
        sprites: {
          bossJellyfish:     "./assets/sprites/boss_jellyfish.gif",
          boxJellyfishIdle:  "./assets/sprites/box_jellyfish_idle.gif",
          boxJellyfishHurt:  "./assets/sprites/box_jellyfish_hurt.gif",
          stinkyJellyfish:   "./assets/sprites/stinky_jellyfish.gif",
          paradiseJellyfish: "./assets/sprites/paradise_jellyfish.gif"
        },
        bubbleImgs: {
          green:     "./assets/bubble/img/green_bubble.png",
          pink:      "./assets/bubble/img/pink_bubble.png",
          yellow:    "./assets/bubble/img/yellow_bubble.png",
          rainbow:   "./assets/bubble/img/rainbow_bubble.png",
          sonarItem: "./assets/bubble/img/item_sonar_pearl.png",
          ink:       ""
        }
      },
      memory: {
        boxBg:            "./assets/bg/stage3_memory_box_bg.png",
        pageBg:           "./assets/bg/stage3_memory_page_bg.png",
        rightBg:          "./assets/bg/stage3_memory_right_bg.png",
        cardBack:         "./assets/memory/img/card_back_rune.png",
        cardFrontConcept: "./assets/memory/img/card_front_concept.png",
        cardFrontDetail:  "./assets/memory/img/card_front_detail.png",
        cardFrontRune:    "./assets/memory/img/card_front_rune.png",
        monsterIdle:      "./assets/sprites/monster_memory.gif",
        monsterHurt:      "./assets/sprites/monster_memory_hurt.gif",
        monsterWave:      "./assets/fx/monster_memory_wave.gif",
        items: {
          peek:   "./assets/memory/img/item_memory_peek.png",
          reveal: "./assets/memory/img/item_memory_reveal.png"
        }
      },
      bridge: {
        boxBg:        "./assets/bg/stage3_bridge_bg.png",
        pageBg:       "./assets/bg/stage3_bridge_page_bg.png",
        canyonBg:     "./assets/bg/stage3_bridge_canyon_bg.png",
        quarryBg:     "./assets/bg/stage3_bridge_quarry_bg.png",
        monsterIdle:  "./assets/sprites/monster_bridge.gif",
        monsterHurt:  "./assets/sprites/monster_bridge_hurt.gif",
        monsterWave:  "./assets/fx/monster_bridge_wave.gif",
        monsterScale: 0.76,
        cliffLeft:    "./assets/bridge/img/cliff_left.png",
        cliffRight:   "./assets/bridge/img/cliff_right.png",
        slotEmpty:    "./assets/bridge/img/slot_empty.png",
        slotDraft:    "./assets/bridge/img/slot_draft.png",
        slotLocked:   "./assets/bridge/img/slot_locked.png",
        slabCard:     "./assets/bridge/img/slab_card.png"
      },
      slash: {
        boxBg:       "./assets/bg/stage4_slash_box_bg.png",
        pageBg:      "./assets/bg/stage4_slash_page_bg.png",
        monsterIdle: "./assets/sprites/monster_boss.gif",
        monsterHurt: "./assets/sprites/monster_boss_hurt.gif"
      }
    },

    audio: {
      bgm: {
        lobby:      "./assets/audio/bgm/bgm_lobby.mp3",
        tetris:     "./assets/audio/bgm/bgm_stage1-tetris.mp3",
        trees:      "./assets/audio/bgm/bgm_stage1-trees.mp3",
        wordsearch: "./assets/audio/bgm/bgm_stage1-wordsearch.mp3",
        mole:       "./assets/audio/bgm/bgm_stage2-mole.mp3",
        runner:     "./assets/audio/bgm/bgm_stage2-runner.mp3",
        bubble:     "./assets/audio/bgm/bgm_stage2-bubble.mp3",
        memory:     "./assets/audio/bgm/bgm_stage3-memory.mp3",
        bridge:     "./assets/audio/bgm/bgm_stage3-bridge.mp3",
        slash:      "./assets/audio/bgm/bgm_stage4-slash.mp3",
        victory:    "./assets/audio/bgm/bgm_victory.mp3",
        defeat:     "./assets/audio/bgm/bgm_defeat.mp3"
      },
      sfx: {
        heal:      "./assets/audio/sfx/sfx_heal.wav",
        heartLoss: "./assets/audio/sfx/sfx_heart-loss.wav",
        victory:   "./assets/audio/sfx/sfx_victory.wav",
        defeat:    "./assets/audio/sfx/sfx_defeat.wav",
        correct:   "./assets/audio/sfx/sfx_correct.wav",
        wrong:     "./assets/audio/sfx/sfx_wrong.wav",

        moveLeft:  "./assets/audio/sfx/sfx_tetris-move-left.wav",
        moveRight: "./assets/audio/sfx/sfx_tetris-move-right.wav",
        hardDrop:  "./assets/audio/sfx/sfx_tetris-hard-drop.wav",
        combo:     "./assets/audio/sfx/sfx_tetris-combo.wav",
        purify:    "./assets/audio/sfx/sfx_tetris-purify.wav",
        slowmo:    "./assets/audio/sfx/sfx_tetris-slowmo.wav",

        applePick:  "./assets/audio/sfx/sfx_apple-pick.wav",
        appleHang:  "./assets/audio/sfx/sfx_apple-hang.wav",
        appleLock:  "./assets/audio/sfx/sfx_apple-lock.wav",
        itemGlow:   "./assets/audio/sfx/sfx_item-glow.wav",
        itemRecall: "./assets/audio/sfx/sfx_item-recall.wav",

        wsSelect:    "./assets/audio/sfx/sfx_ws-select.wav",
        wsFound:     "./assets/audio/sfx/sfx_ws-found.wav",
        wsStar:      "./assets/audio/sfx/sfx_ws-star.wav",
        wsDeclutter: "./assets/audio/sfx/sfx_ws-declutter.wav",
        wsShuffle:   "./assets/audio/sfx/sfx_ws-shuffle.wav",

        bubblePop:      "./assets/audio/sfx/sfx_bubble-pop.wav",
        pearlHit:       "./assets/audio/sfx/sfx_pearl-hit.wav",
        sonarBlast:     "./assets/audio/sfx/sfx_sonar-blast.wav",
        jellyfishShock: "./assets/audio/sfx/sfx_jellyfish-shock.wav",
        jellyfishDaze:  "./assets/audio/sfx/sfx_jellyfish-daze.wav",
        shieldBreak:    "./assets/audio/sfx/sfx_shield-break.wav",

        cardFlip:   "./assets/audio/sfx/sfx_memory-flip.wav",
        cardMatch:  "./assets/audio/sfx/sfx_memory-match.wav",
        cardPeek:   "./assets/audio/sfx/sfx_memory-peek.wav",
        cardReveal: "./assets/audio/sfx/sfx_memory-reveal.wav",

        bridgePlace:  "./assets/audio/sfx/sfx_bridge-place.wav",
        bridgeRemove: "./assets/audio/sfx/sfx_bridge-remove.wav",
        bridgeSwap:   "./assets/audio/sfx/sfx_bridge-swap.wav",
        bridgeStep:   "./assets/audio/sfx/sfx_bridge-step.wav",
        bridgeFall:   "./assets/audio/sfx/sfx_bridge-fall.wav",
        bridgeHint:   "./assets/audio/sfx/sfx_bridge-hint.wav"
      }
    },

    roulette: {
      wheelBg: "./assets/prizes/wheel_bg.png",
      prizes: [
        {
          id: "coin_1",
          name: "1 枚魔導金幣",
          shortLabel: "1 金幣",
          coins: 1,
          desc: "獲得 1 枚閃亮魔導金幣，積少成多！",
          color: "#3b82f6",
          accent: "#93c5fd",
          weight: 30,
          img: "./assets/prizes/prize_1.png"
        },
        {
          id: "coin_3",
          name: "3 枚魔導金幣",
          shortLabel: "3 金幣",
          coins: 3,
          desc: "獲得 3 枚魔導金幣，手氣不錯喔！",
          color: "#10b981",
          accent: "#6ee7b7",
          weight: 28,
          img: "./assets/prizes/prize_3.png"
        },
        {
          id: "coin_5",
          name: "5 枚魔導金幣",
          shortLabel: "5 金幣",
          coins: 5,
          desc: "獲得 5 枚魔導金幣，幸運女神眷顧！",
          color: "#8b5cf6",
          accent: "#c4b5fd",
          weight: 22,
          img: "./assets/prizes/prize_5.png"
        },
        {
          id: "coin_7",
          name: "7 枚魔導金幣",
          shortLabel: "7 金幣",
          coins: 7,
          desc: "獲得 7 枚豪華魔導金幣，超級幸運！",
          color: "#f97316",
          accent: "#fdba74",
          weight: 13,
          img: "./assets/prizes/prize_7.png"
        },
        {
          id: "coin_10",
          name: "10 枚魔導金幣（特獎）",
          shortLabel: "10 金幣",
          coins: 10,
          desc: "恭喜抽中頭獎 10 枚黃金魔導金幣！",
          color: "#eab308",
          accent: "#fef08a",
          weight: 7,
          img: "./assets/prizes/prize_10.png"
        }
      ]
    }
  };

  function getStagePayloadAssets(modeKey) {
    const stageCfg = GAME_ASSETS.stages[modeKey] || {};
    const def = GAME_ASSETS.defaults;
    const sh = GAME_ASSETS.shared;
    const modeScoring = (GAME_RULES.scoring && GAME_RULES.scoring[modeKey]) || {};

    return {
      rules: {
        maxHearts: GAME_RULES.maxHearts,
        reviveOnZeroHearts: GAME_RULES.reviveOnZeroHearts,
        zeroHeartPenalty: GAME_RULES.zeroHeartPenalty,
        zeroHeartReviveHearts: GAME_RULES.zeroHeartReviveHearts,
        maxStageScore: modeScoring.maxStageScore || GAME_RULES.maxStageScore || 4000,
        trophies: GAME_RULES.trophies,
        scoring: modeScoring
      },
      battleAssets: {
        boxBg:        stageCfg.boxBg || "",
        bg:           stageCfg.boxBg || "",
        frame:        sh.battleFrame || "",
        witchIdle:    def.witchIdle,
        witchWalk:    stageCfg.witchWalk || def.witchWalk || "./assets/sprites/witch_walk.gif",
        witchHurt:    def.witchHurt,
        witchWave:    stageCfg.witchWave || def.witchWave,
        monsterIdle:  stageCfg.monsterIdle || "",
        monsterHurt:  stageCfg.monsterHurt || "",
        monsterWave:  stageCfg.monsterWave || def.monsterWave || "",
        monsterScale: typeof stageCfg.monsterScale === "number" ? stageCfg.monsterScale : 0.76
      },
      sceneAssets: {
        pageBg:                  stageCfg.pageBg || "",
        leftBg:                  stageCfg.leftBg || "",
        rightBg:                 stageCfg.rightBg || "",
        gridBg:                  stageCfg.gridBg || "",
        clueFrame:               stageCfg.clueFrame || "",
        clueFrameFound:          stageCfg.clueFrameFound || "",
        canyonBg:                stageCfg.canyonBg || "",
        quarryBg:                stageCfg.quarryBg || "",
        cliffLeft:               stageCfg.cliffLeft || "",
        cliffRight:              stageCfg.cliffRight || "",
        slotEmpty:               stageCfg.slotEmpty || "",
        slotDraft:               stageCfg.slotDraft || "",
        slotLocked:              stageCfg.slotLocked || "",
        slabCard:                stageCfg.slabCard || "",
        confirmDialogFrame:      sh.confirmDialogFrame || "",
        witchConfirmPracticeEnd: sh.witchConfirmPracticeEnd || "",
        witchConfirmReplay:      sh.witchConfirmReplay || "",
        witchConfirmHome:        sh.witchConfirmHome || "",
        cardBack:                stageCfg.cardBack || "",
        cardFrontConcept:        stageCfg.cardFrontConcept || "",
        cardFrontDetail:         stageCfg.cardFrontDetail || "",
        cardFrontRune:           stageCfg.cardFrontRune || "",
        sprites:                 stageCfg.sprites || {},
        orbs:                    stageCfg.orbs || {},
        gates:                   stageCfg.gates || {},
        bubbleImgs:              stageCfg.bubbleImgs || {},
        btn:                     stageCfg.btn || {},
        bins:                    stageCfg.bins || [],
        blocks:                  stageCfg.blocks || {},
        trees:                   stageCfg.trees || [],
        labelPlate:              stageCfg.labelPlate || "",
        basketEmpty:             stageCfg.basketEmpty || stageCfg.basketBg || "",
        basketFull:              stageCfg.basketFull || "",
        basketBg:                stageCfg.basketBg || stageCfg.basketEmpty || "",
        apples:                  stageCfg.apples || {},
        items:                   stageCfg.items || {},
        boardImg:                stageCfg.boardImg || ""
      },
      audioAssets: GAME_ASSETS.audio || { bgm: {}, sfx: {} }
    };
  }

  global.GAME_RULES = GAME_RULES;
  global.GAME_ASSETS = GAME_ASSETS;
  global.getStagePayloadAssets = getStagePayloadAssets;
})(window);