import { Database as SqlJsDatabase } from 'sql.js';

export function seedTVSeries(db: SqlJsDatabase): void {
  const run = (sql: string, params: any[] = []) => {
    try { db.run(sql, params); } catch {}
  };
  const i = (sql: string, ...params: any[]) => run(sql, params);

  // Default settings
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'theme', 'zero-one');
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'master_volume', '80');
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'henshin_volume', '100');
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'finisher_volume', '100');
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'language', 'zh-CN');
  i('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)', 'animation_intensity', 'medium');

  // === Zero-One (2019) ===
  i('INSERT OR IGNORE INTO tv_series (id, name, name_jp, year, era, episode_count, description, sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-zero-one', '假面骑士Zero-One', '仮面ライダーゼロワン', 2019, 'reiwa', 45, '令和首部假面骑士，以人工智能与人类共存为主题', 1);

  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-zero-one','假面骑士Zero-One','仮面ライダーゼロワン','飞电或人','tv-zero-one',1);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-vulcan','假面骑士Vulcan','仮面ライダーバルカン','不破谏','tv-zero-one',2);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-valkyrie','假面骑士Valkyrie','仮面ライダーバルキリー','刃唯阿','tv-zero-one',3);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-jin','假面骑士迅','仮面ライダー迅','迅','tv-zero-one',4);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-horobi','假面骑士灭','仮面ライダー滅','灭','tv-zero-one',5);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-thouser','假面骑士Thouser','仮面ライダーサウザー','天津垓','tv-zero-one',6);

  // Forms
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rising-hopper','rider-zero-one','Rising Hopper','ライジングホッパー',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-shining-hopper','rider-zero-one','Shining Hopper','シャイニングホッパー',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-shining-assault','rider-zero-one','Shining Assault Hopper','シャイニングアサルトホッパー',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-metal-cluster','rider-zero-one','Metal Cluster Hopper','メタルクラスタホッパー',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-zero-two','rider-zero-one','Zero-Two','ゼロツー',0,5);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-shooting-wolf','rider-vulcan','Shooting Wolf','シューティングウルフ',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-punching-kong','rider-vulcan','Punching Kong','パンチングコング',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rampage-vulcan','rider-vulcan','Rampage Vulcan','ランペイジバルカン',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rushing-cheetah','rider-valkyrie','Rushing Cheetah','ラッシングチーター',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-flying-falcon','rider-jin','Flying Falcon','フライングファルコン',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-burning-falcon','rider-jin','Burning Falcon','バーニングファルコン',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-sting-scorpion','rider-horobi','Sting Scorpion','スティングスコーピオン',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-thouser','rider-thouser','Thouser','サウザー',1,1);

  // Sounds helper
  const s = (id: string, fid: string, name: string, cat: string, fp: string, dur: number, tags: string) =>
    i('INSERT OR IGNORE INTO sounds (id,form_id,name,category,file_path,duration,source,download_status,tags) VALUES (?,?,?,?,?,?,?,?,?)',
      id, fid, name, cat, fp, dur, '内置', 'not_downloaded', tags);

  s('snd-rising-henshin','form-rising-hopper','变身音效','henshin','sounds/zero-one/rising_hopper_henshin.mp3',5.0,'["变身","Zero-One"]');
  s('snd-rising-impact','form-rising-hopper','Rising Impact','finisher','sounds/zero-one/rising_impact.mp3',3.0,'["必杀技"]');
  s('snd-progrise-key','form-rising-hopper','Progrise Key 按键音','other','sounds/zero-one/progrise_key.mp3',1.5,'["腰带音"]');
  s('snd-shining-henshin','form-shining-hopper','变身音效','henshin','sounds/zero-one/shining_hopper_henshin.mp3',5.0,'["变身","强化"]');
  s('snd-shining-impact','form-shining-hopper','Shining Impact','finisher','sounds/zero-one/shining_impact.mp3',3.0,'["必杀技"]');
  s('snd-zero-two-henshin','form-zero-two','变身音效','henshin','sounds/zero-one/zero_two_henshin.mp3',4.5,'["变身","最终"]');
  s('snd-zero-two-bigbang','form-zero-two','Zero-Two Big Bang','finisher','sounds/zero-one/zero_two_bigbang.mp3',3.5,'["必杀技"]');
  s('snd-shooting-wolf-henshin','form-shooting-wolf','变身音效','henshin','sounds/zero-one/shooting_wolf_henshin.mp3',5.0,'["变身"]');
  s('snd-shooting-blast','form-shooting-wolf','Shooting Blast','finisher','sounds/zero-one/shooting_blast.mp3',3.0,'["必杀技"]');

  // Henshin steps helper
  const hs = (rid: string, ord: number, typ: string, lbl: string, sid: string|null, anim: string|null, wait: number, adv: number|null) =>
    i('INSERT OR IGNORE INTO henshin_steps (rider_id,step_order,step_type,label,sound_id,animation,wait_for_user_action,auto_advance_ms) VALUES (?,?,?,?,?,?,?,?)',
      rid, ord, typ, lbl, sid, anim, wait, adv);

  hs('rider-zero-one',1,'click','按下 Rising Hopper Progrise Key','snd-progrise-key','key-press',1,null);
  hs('rider-zero-one',2,'auto','Authorize!',null,'scanning',0,2500);
  hs('rider-zero-one',3,'click','插入腰带并推动!','snd-rising-henshin','insert-key',1,null);
  hs('rider-zero-one',4,'auto','变身完成! Rising Hopper!',null,'henshin-complete',0,5000);

  // === Saber (2020) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-saber','假面骑士Saber','仮面ライダーセイバー',2020,'reiwa',47,'以圣剑与书为主题的假面骑士',2);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-saber','假面骑士Saber','仮面ライダーセイバー','神山飞羽真','tv-saber',1);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-blades','假面骑士Blades','仮面ライダーブレイズ','新堂伦太郎','tv-saber',2);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-espada','假面骑士Espada','仮面ライダーエスパーダ','富加宫贤人','tv-saber',3);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-brave-dragon','rider-saber','Brave Dragon','ブレイブドラゴン',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-crimson-dragon','rider-saber','Crimson Dragon','クリムゾンドラゴン',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-dragonic-knight','rider-saber','Dragonic Knight','ドラゴニックナイト',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-xross-saber','rider-saber','Xross Saber','クロスセイバー',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-lion-senki','rider-blades','Lion Senki','ライオン戦記',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-lamp-alangina','rider-espada','Lamp do Alangina','ランプドアランジーナ',1,1);

  s('snd-brave-dragon-henshin','form-brave-dragon','变身音效','henshin','sounds/saber/brave_dragon_henshin.mp3',6.0,'["变身"]');
  s('snd-brave-dragon-finisher','form-brave-dragon','必杀技','finisher','sounds/saber/brave_dragon_finisher.mp3',3.5,'["必杀技"]');

  hs('rider-saber',1,'click','拔出圣剑！',null,'draw-sword',1,null);
  hs('rider-saber',2,'auto','烈火拔刀！','snd-brave-dragon-henshin','fire-slash',0,3000);
  hs('rider-saber',3,'click','举起圣剑变身！',null,'raise-sword',1,null);
  hs('rider-saber',4,'auto','变身完成！Brave Dragon!',null,'henshin-complete',0,5000);

  // === Revice (2021) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-revice','假面骑士Revice','仮面ライダーリバイス',2021,'reiwa',50,'恶魔与人类搭档的双人假面骑士',3);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-revi','假面骑士Revi','仮面ライダーリバイ','五十岚一辉','tv-revice',1);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-vice','假面骑士Vice','仮面ライダーバイス','Vice','tv-revice',2);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rex-genome','rider-revi','Rex Genome','レックスゲノム',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-vice-rex','rider-vice','Rex Genome','レックスゲノム',1,1);

  s('snd-rex-henshin','form-rex-genome','变身音效','henshin','sounds/revice/rex_genome_henshin.mp3',5.5,'["变身"]');
  s('snd-rex-finisher','form-rex-genome','必杀技','finisher','sounds/revice/rex_finisher.mp3',3.0,'["必杀技"]');

  hs('rider-revi',1,'click','按下 Revice Driver!',null,'press-driver',1,null);
  hs('rider-revi',2,'auto','Buddy Up!','snd-rex-henshin','buddy-up',0,2500);
  hs('rider-revi',3,'click','与恶魔签订契约！',null,'contract',1,null);
  hs('rider-revi',4,'auto','变身完成！',null,'henshin-complete',0,5000);

  // === W (2009) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-w','假面骑士W','仮面ライダーW',2009,'heisei',49,'二人一体的侦探假面骑士',10);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-w','假面骑士W','仮面ライダーW','左翔太郎 & 菲利普','tv-w',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-cyclone-joker','rider-w','Cyclone Joker','サイクロンジョーカー',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-heat-metal','rider-w','Heat Metal','ヒートメタル',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-luna-trigger','rider-w','Luna Trigger','ルナトリガー',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-fang-joker','rider-w','Fang Joker','ファングジョーカー',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-cyclone-joker-xtreme','rider-w','Cyclone Joker Xtreme','サイクロンジョーカーエクストリーム',0,5);

  s('snd-cj-henshin','form-cyclone-joker','变身音效','henshin','sounds/w/cyclone_joker_henshin.mp3',5.0,'["变身"]');
  s('snd-cj-finisher','form-cyclone-joker','Joker Extreme','finisher','sounds/w/joker_extreme.mp3',3.0,'["必杀技"]');

  hs('rider-w',1,'click','插入 Cyclone 记忆体!',null,'insert-memory',1,null);
  hs('rider-w',2,'click','插入 Joker 记忆体!',null,'insert-memory',1,null);
  hs('rider-w',3,'click','合上驱动器!','snd-cj-henshin','close-driver',1,null);
  hs('rider-w',4,'auto','Cyclone! Joker! 变身完成!',null,'henshin-complete',0,5000);

  // === OOO (2010) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-ooo','假面骑士OOO','仮面ライダーOOO',2010,'heisei',48,'使用欲望硬币变身的假面骑士',11);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-ooo','假面骑士OOO','仮面ライダーOOO','火野映司','tv-ooo',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-tatoba','rider-ooo','TaToBa Combo','タトバコンボ',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-gatakiriba','rider-ooo','GataKiriBa Combo','ガタキリバコンボ',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-ratorata','rider-ooo','RaToraTa Combo','ラトラーターコンボ',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-putotyra','rider-ooo','PuToTyra Combo','プトティラコンボ',0,4);

  s('snd-tatoba-henshin','form-tatoba','变身音效','henshin','sounds/ooo/tatoba_henshin.mp3',6.0,'["变身"]');

  hs('rider-ooo',1,'click','扫描 Taka 硬币!',null,'scan-coin',1,null);
  hs('rider-ooo',2,'click','扫描 Tora 硬币!',null,'scan-coin',1,null);
  hs('rider-ooo',3,'click','扫描 Batta 硬币!',null,'scan-coin',1,null);
  hs('rider-ooo',4,'click','刷下 OOO Driver!','snd-tatoba-henshin','scan-driver',1,null);
  hs('rider-ooo',5,'auto','Ta-To-Ba! TaToBa!',null,'henshin-complete',0,5000);

  // === Build (2017) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-build','假面骑士Build','仮面ライダービルド',2017,'heisei',49,'天才物理学家变身的假面骑士',18);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-build','假面骑士Build','仮面ライダービルド','桐生战兔','tv-build',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rabbit-tank','rider-build','Rabbit Tank','ラビットタンク',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-hawk-gatling','rider-build','Hawk Gatling','ホークガトリング',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rabbit-rabbit','rider-build','Rabbit Rabbit','ラビットラビット',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-tank-tank','rider-build','Tank Tank','タンクタンク',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-genius','rider-build','Genius Form','ジーニアスフォーム',0,5);

  s('snd-rabbit-tank-henshin','form-rabbit-tank','变身音效','henshin','sounds/build/rabbit_tank_henshin.mp3',5.5,'["变身"]');

  hs('rider-build',1,'click','插入 Rabbit 满瓶!',null,'insert-bottle',1,null);
  hs('rider-build',2,'click','插入 Tank 满瓶!',null,'insert-bottle',1,null);
  hs('rider-build',3,'click','摇动驱动器!','snd-rabbit-tank-henshin','shake-driver',1,null);
  hs('rider-build',4,'auto','Rabbit! Tank! Best Match!',null,'henshin-complete',0,5000);

  // === Kuuga (2000) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-kuuga','假面骑士Kuuga','仮面ライダークウガ',2000,'heisei',49,'平成年间首部假面骑士',20);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-kuuga','假面骑士Kuuga','仮面ライダークウガ','五代雄介','tv-kuuga',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-mighty','rider-kuuga','Mighty Form','マイティフォーム',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-dragon','rider-kuuga','Dragon Form','ドラゴンフォーム',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-pegasus','rider-kuuga','Pegasus Form','ペガサスフォーム',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-titan','rider-kuuga','Titan Form','タイタンフォーム',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-ultimate','rider-kuuga','Ultimate Form','アルティメットフォーム',0,5);

  s('snd-mighty-henshin','form-mighty','变身音效','henshin','sounds/kuuga/mighty_henshin.mp3',4.0,'["变身"]');

  hs('rider-kuuga',1,'click','按下 Arcle 腰带!',null,'press-belt',1,null);
  hs('rider-kuuga',2,'auto','腰带能量充填...',null,'energy-charge',0,2000);
  hs('rider-kuuga',3,'auto','变身!','snd-mighty-henshin','henshin',0,3000);
  hs('rider-kuuga',4,'auto','假面骑士Kuuga!',null,'henshin-complete',0,4000);

  // === Decade (2009) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-decade','假面骑士Decade','仮面ライダーディケイド',2009,'heisei',31,'穿梭于各个骑士世界的破坏者',21);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-decade','假面骑士Decade','仮面ライダーディケイド','门矢士','tv-decade',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-decade','rider-decade','Decade','ディケイド',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-decade-complete','rider-decade','Complete Form','コンプリートフォーム',0,2);

  s('snd-decade-henshin','form-decade','变身音效','henshin','sounds/decade/decade_henshin.mp3',4.5,'["变身"]');

  hs('rider-decade',1,'click','插入 KamenRide 卡片!',null,'insert-card',1,null);
  hs('rider-decade',2,'auto','KamenRide...',null,'card-scan',0,2000);
  hs('rider-decade',3,'click','合上 DecaDriver!','snd-decade-henshin','close-driver',1,null);
  hs('rider-decade',4,'auto','Decade! 变身完成!',null,'henshin-complete',0,5000);

  // === Den-O (2007) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-den-o','假面骑士电王','仮面ライダー電王',2007,'heisei',49,'时间列车上的假面骑士',22);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-den-o','假面骑士电王','仮面ライダー電王','野上良太郎','tv-den-o',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-sword','rider-den-o','Sword Form','ソードフォーム',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-rod','rider-den-o','Rod Form','ロッドフォーム',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-axe','rider-den-o','Axe Form','アックスフォーム',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-gun','rider-den-o','Gun Form','ガンフォーム',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-liner','rider-den-o','Liner Form','ライナーフォーム',0,5);

  s('snd-sword-henshin','form-sword','变身音效','henshin','sounds/den-o/sword_form_henshin.mp3',5.0,'["变身"]');

  hs('rider-den-o',1,'click','按下腰带按钮!',null,'press-belt',1,null);
  hs('rider-den-o',2,'auto','Sword Form!','snd-sword-henshin','form-select',0,2500);
  hs('rider-den-o',3,'auto','俺、参上!',null,'pose',0,3000);
  hs('rider-den-o',4,'auto','变身完成!',null,'henshin-complete',0,4000);

  // === Geats (2022) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-geats','假面骑士Geats','仮面ライダーギーツ',2022,'reiwa',49,'欲望大奖赛中战斗的假面骑士',4);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-geats','假面骑士Geats','仮面ライダーギーツ','浮世英寿','tv-geats',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-geats-entry','rider-geats','Entry Form','エントリーフォーム',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-geats-magnum-boost','rider-geats','Magnum Boost','マグナムブースト',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-geats-boost-mkii','rider-geats','Boost Mk-II','ブーストマークⅡ',0,3);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-geats-boost-mkiii','rider-geats','Boost Mk-III','ブーストマークⅢ',0,4);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-geats-ix','rider-geats','Geats IX','ギーツIX',0,5);

  s('snd-geats-henshin','form-geats-magnum-boost','变身音效','henshin','sounds/geats/magnum_boost_henshin.mp3',5.0,'["变身"]');

  hs('rider-geats',1,'click','装填 Desire Driver!',null,'load-driver',1,null);
  hs('rider-geats',2,'auto','Magnum!',null,'buckle-spin',0,1500);
  hs('rider-geats',3,'click','Boost! 推动手柄!',null,'boost',1,null);
  hs('rider-geats',4,'auto','变身完成! Ready, Fight!','snd-geats-henshin','henshin-complete',0,5000);

  // === 假面骑士1号 (1971) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-kamen-rider-1','假面骑士','仮面ライダー',1971,'showa',98,'最初的假面骑士，改造人的传说',30);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-ichigo','假面骑士1号','仮面ライダー1号','本乡猛','tv-kamen-rider-1',1);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-nigo','假面骑士2号','仮面ライダー2号','一文字隼人','tv-kamen-rider-1',2);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-ichigo','rider-ichigo','假面骑士1号','仮面ライダー1号',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-nigo','rider-nigo','假面骑士2号','仮面ライダー2号',1,1);

  s('snd-ichigo-henshin','form-ichigo','变身音效','henshin','sounds/showa/ichigo_henshin.mp3',3.0,'["变身","昭和"]');

  hs('rider-ichigo',1,'click','启动台风腰带!',null,'activate-belt',1,null);
  hs('rider-ichigo',2,'auto','风车旋转...',null,'windmill',0,2000);
  hs('rider-ichigo',3,'auto','变身!','snd-ichigo-henshin','henshin',0,3000);
  hs('rider-ichigo',4,'auto','假面骑士1号!',null,'henshin-complete',0,4000);

  // === Black RX (1988) ===
  i('INSERT OR IGNORE INTO tv_series (id,name,name_jp,year,era,episode_count,description,sort_order) VALUES (?,?,?,?,?,?,?,?)',
    'tv-black-rx','假面骑士Black RX','仮面ライダーBLACK RX',1988,'showa',47,'太阳之子',31);
  i('INSERT OR IGNORE INTO riders (id,name,name_jp,alter_ego,tv_series_id,sort_order) VALUES (?,?,?,?,?,?)', 'rider-black-rx','假面骑士Black RX','仮面ライダーBLACK RX','南光太郎','tv-black-rx',1);

  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-black-rx','rider-black-rx','Black RX','ブラックRX',1,1);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-robo-rider','rider-black-rx','Robo Rider','ロボライダー',0,2);
  i('INSERT OR IGNORE INTO rider_forms (id,rider_id,name,name_jp,is_base_form,sort_order) VALUES (?,?,?,?,?,?)', 'form-bio-rider','rider-black-rx','Bio Rider','バイオライダー',0,3);

  s('snd-black-rx-henshin','form-black-rx','变身音效','henshin','sounds/showa/black_rx_henshin.mp3',3.5,'["变身","昭和"]');

  hs('rider-black-rx',1,'click','变身!','snd-black-rx-henshin','sun-pose',1,null);
  hs('rider-black-rx',2,'auto','太阳之子 Black RX!',null,'henshin-complete',0,4000);
}
