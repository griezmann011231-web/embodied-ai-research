'use strict';

window.research = (() => {
  const checked = '已核验';
  const reported = '原报告载述未核验';
  const missing = '来源缺失';
  const conflict = '口径冲突';
  const analysis = '待一手验证';
  const demo = '演示假设';
  const date = '2026-11-27';
  const evidence = {};
  function add(id, title, chapter, pptPage, claimType, verificationStatus, sourceName, sourceDate, period, summary, note, sourceUrl = '') {
    evidence[id] = {
      id, title, chapter, pptPage, claimType, verificationStatus, sourceName, sourceDate, period, summary, note, sourceUrl,
      verifiedAt: verificationStatus === checked ? date : ''
    };
    return id;
  }
  function market(id, source, scope, geography, period, unit, value, sourceDate, kind, status, page, note, url) {
    add(id, scope, '市场', page, kind === '预测' ? '预测' : '事实', status, source, sourceDate, period,
      geography + '，' + period + '，' + value + ' ' + unit + '。' + note, note, url);
    Object.assign(evidence[id], {geography, scope, unit, value, kind});
    return evidence[id];
  }

  const idc = 'https://www.idc.com/resource-center/blog/%E5%8D%8A%E5%B9%B4%E5%87%BA%E8%B4%A7-2-5-%E4%B8%87%E5%8F%B0%EF%BC%8C%E5%90%8C%E6%AF%94%E5%A2%9E%E9%95%BF432-1%EF%BC%9A%E5%85%A8%E7%90%83%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%95%86%E4%B8%9A/';
  const marketRows = [
    market('E01','IFR','全尺寸人形机器人销量','全球','2025','台','约 7,000','2026-09-30','实际',checked,'7–8','IFR 公布的身高超过 140 cm 的全尺寸人形机器人销量，用于商业和专业应用，排除研发和娱乐用途。','https://ifr.org/ifr-press-releases/news/additive-manufacturing-statistics/'),
    market('E02','IDC','人形机器人出货量','全球','2026H1','万台','近 2.5','2026-09-29','实际',checked,'7–8','机构跟踪的出货量，与 IFR 的全尺寸销量口径不同。',idc),
    market('E03','IDC','人形机器人市场规模','全球','2026H1','亿美元','超过 7.4','2026-09-29','实际',checked,'7–8','半年市场规模。无法据此推定全年收入上限。',idc),
    market('E04','赛迪顾问','人形机器人产业规模','中国','2030','亿元人民币','861','2024-12（报告标注）','预测',reported,'7','原报告标注含上下游。完整原始报告待补。'),
    market('E05','中国电子学会','人形机器人市场规模','中国','2030','亿元人民币','约 8,700','2023-08（报告标注）','预测',reported,'7','原报告标注为整机口径。机构原文和覆盖边界待核。'),
    market('E06','亿欧智库','广义具身智能市场规模','中国','2027','万亿元人民币','1.25','2025-09（报告标注）','预测',conflict,'7','以原报告表格年份暂列 2027。标题写 2030，且对象为广义具身智能，机构原文待补。'),
    market('E07','Goldman Sachs Research','人形机器人市场规模','全球','2035','亿美元','380','2024-02-27','预测',checked,'7','核验的是 2024 年公开版预测。原报告提及的 1,380 亿美元版本待补原文。','https://www.goldmansachs.com/insights/articles/the-global-market-for-robots-could-reach-38-billion-by-2035.html'),
    market('E08','Morgan Stanley Research','人形机器人市场规模','全球','2050','万亿美元','约 5','2025-05-14','预测',checked,'7','长期模型输出。公开稿还讨论供应链、维修与支持，比较前需核对模型边界。','https://www.morganstanley.com/insights/articles/humanoid-robot-market-5-trillion-by-2050'),
    market('E09','GGII','人形机器人出货量','全球','2030','万台','近 34','2025-04（报告标注）','预测',reported,'7','原报告载述为其中一版，报告称已多次修订，原文待补。'),
    market('E10','GGII','人形机器人市场规模','全球','2030','亿元人民币','超过 640','2025-04（报告标注）','预测',reported,'7','按原报告所列人民币金额保留。原文及对应版本待补。')
  ];

  add('E11','BMW 车身车间的 Figure 02 试点','场景','20','事实',checked,'BMW Group PressClub','2026-02-27','2025 年试点',
    'Spartanburg 车身车间用 Figure 02 将钣金件放到焊接夹具中，约累计运行 1,250 小时，支持超过 30,000 辆 BMW X3 的生产。',
    '这是单一工序的客户披露。累计工时与连续无干预时长需分开，公告未给出合同价格、试点回本或复购数据。',
    'https://www.press.bmwgroup.com/global/article/attachment/T0455864EN/644966');
  add('E12','GXO 仓库的 Digit 试点与多年服务协议','场景','12、21','事实',checked,'GXO Logistics 投资者关系公告','2024-06-27','2023 年末试点与 2024 年签约',
    '概念验证后，GXO 宣布与 Agility 签订多年 RaaS 协议，在 SPANX 仓库由 Digit 与 AMR 配合，把周转箱移至传送带。',
    '公告可核验协议及部署范围。合同金额、使用台数、单位经济及续约结果仍需另外核对。',
    'https://investors.gxo.com/news-releases/news-release-details/gxo-signs-industry-first-multi-year-agreement-agility-robotics/');
  add('E13','人形机器人定义与形态边界','市场','6','事实',checked,'IFR 人形机器人统计问卷','问卷未标注','2024–2025 问卷',
    'IFR 问卷要求类人躯干、手臂、感知与自主运行，移动方式可以是双足或轮式。',
    '问卷允许在无法提供安装数据时报告出货。引用具体统计值时应按该统计的适用范围注明。',
    'https://ifr.org/img/worldrobotics/IFR_Questionnaire_on_Humaniods.pdf');
  add('E14','大脑、小脑与肢体的政策技术重点','市场','6、10','事实',checked,'工业和信息化部《人形机器人创新发展指导意见》','2023-11-02','政策文件',
    '文件将感知决策、运动控制和肢体列为人形机器人创新方向。',
    '技术方向和政策目标需与市场实际部署进度分开。',
    'https://www.miit.gov.cn/jgsj/kjs/wjfb/art/2023/art_50316f76a9b1454b898c7bb2a5846b79.html');
  add('E15','制造业法人单位从业人数','市场','9','事实',checked,'国家统计局第五次全国经济普查公报（第三号）','2024-12-26','2023 年末',
    '工业企业法人单位中，制造业从业人员为 10,481.4 万人。',
    '这是就业人数。可替代工位必须结合工序、设备接口、班次和成本单独估计。',
    'https://www.stats.gov.cn/zwfwck/sjfb/202412/t20241226_1957895.html');
  add('E16','中标主体、场景用途与出货量','市场','2、9、16','事实',conflict,'原报告引 IDC、信通院等','原报告各页','2026H1',
    '原报告混列工业用途出货、工业及技术企业中标、制造及仓储出货比例。分母、分类和样本未统一。',
    '待获取同一统计的分子、分母、重叠类别和原表。现阶段无法用于 SAM 折扣。');
  add('E17','产业链分工与 BOM 比较限制','企业','12–14','推断',reported,'原报告产业链拆解与机构转引','多个版本','多个机型',
    '产业链可依次看零部件、本体与模型、集成应用。BOM 表中总成和子件可能嵌套，也跨不同机型与成本分母。',
    '仅用于认识产品分工。精确成本和良率要按机型、配置及报价单复核。');
  add('E18','真机数据供需的算术下界','企业','15、33','推断',reported,'原报告转引数据与本页复算','原引日期未明','原引期间未明',
    '若暂用报告所列供给 50 万小时、需求不少于 1,000 万小时，则缺口比例为 1−50/需求（以万小时计），下界为 95%。',
    '输入数字仍待核验。要支持超过 99%，同口径需求须大于 5,000 万小时。');
  add('E19','场景成熟度与验收指标','场景','16、21、35','推断',reported,'原报告的 TRL 映射与投资决策树','2026-11','原报告基准期',
    '报告把工业上下料、搬运和科教商演放在较靠前位置，家庭应用仍偏验证。',
    '成熟度为原报告分析判断。平均故障间隔（MTBF）、累计作业时长和连续无干预运行时长须分别记录。客户验收线按工位定义。');
  add('E20','三条候选市场进入路径','进入','33、36','推断',analysis,'原报告机会清单与网页新增分析','2026-11','案例分析',
    '从报告 O1、O2、O3 重组精密配套、工位集成与测试工具链三条路径，按假设企业能力和试点成本排序。',
    '客户预算、资质、报价和订单均待验证。优先级随客户证据变化。');
  add('E21','部署回本参数与情景','测算','网页新增','假设',demo,'开发任务书示例与网页演示参数','2026-11','假设稳定运营年度',
    '基准假设设备 30 万元、集成 10 万元、2 个岗位、每岗 15 万元/年、有效替代 80%、增量运营 8 万元/年，简单回本 2.5 年。',
    '参数为纯演示假设。未计融资、折现、残值和部署爬坡，使用前应以客户成本表替换。');
  add('E22','原报告完整 URL 索引','验证','4、37–38','事实',missing,'PPT 附录所列配套研究备忘录','2026-11','原报告基准期',
    '第 38 页称完整 URL 索引见配套备忘录。本次材料仅提供 PPT 和开发任务书。',
    '逐页检查了 PPT 关系文件及可见文字，未发现外部超链接。网页链接来自本次独立检索。');
  add('E23','订单到回款的四类凭证','验证','28、37','推断',analysis,'原报告合同穿透框架与网页新增分析','2026-11','尽调流程',
    '查看采购订单与合同条件、已交付清单与验收报告、会计确认及开票依据、银行回款或应收账龄。',
    '各节点可发生在不同日期。确认收入应结合履约义务、准则与合同判断。');
  add('E24','优必选全尺寸产品销售口径','企业','18、21、28','事实',checked,'优必选 2025 年度报告','2026-04（年报文件）','2025 年度',
    '年报披露全尺寸具身智能人形机器人销量 1,079 台，相关全场景产品及服务收入约人民币 8.20 亿元。',
    '全场景销量和产品及服务分部收入的口径，无法单独推出 Walker S2 的交付、毛利或现款。',
    'https://owebsite-cdn.ubtrobot.com/resources/file/2026/04/21/797179114676293.pdf');
  add('E25','宇树 G1 系列和开发版','企业','19、21','事实',checked,'宇树官方商店 G1','页面未标注','产品页快照',
    '官方商店列有 G1 和 G1 EDU，标准版通过商店销售，二次开发需求指向 EDU 版。',
    '产品页核实产品和渠道。原报告所列销量、上市信息和财务数字未在此核验。',
    'https://shop.unitree.com/collections/humanoid-robot/products/unitree-g1');
  add('E26','智元产品线与下线里程碑','企业','18–19','事实',checked,'智元官方商店公司资料','页面未标注','2026-09-24 里程碑',
    '公司页面列出 A2、X2、G2 等，并称第 20,000 台下线设备于 2026 年 9 月 24 日交付长隆。公司同时披露在长隆部署逾 300 台。',
    '里程碑序号是下线口径。该台交付及现场部署均为公司披露，上市、全量交付和收入口径需另查。',
    'https://store.agibot.com/pages/about-us');
  add('E27','绿的谐波的精密传动产品','企业','12–14、28','事实',checked,'绿的谐波募集说明书（巨潮资讯）','2024-05-18','说明书范围',
    '公司披露产品包括谐波减速器与精密零部件、机电一体化产品、智能自动化装备。',
    '该来源用于核对产品和业务；人形专用收入、特定客户、样件中标和批量交付仍待核。',
    'https://static.cninfo.com.cn/finalpage/2024-05-18/1220089631.PDF');
  add('E28','银河通用 G1 产品定位','企业','20–21','事实',checked,'银河通用开发者平台 G1 文档','页面未标注','产品文档 V2.0',
    '银河通用 G1 使用轮式移动与双臂操作，公司面向零售、工业及医疗等应用。',
    '产品定位由厂商披露。实际负荷与任务效率应按具体型号、工位和验收数据验证。',
    'https://developer.galbot.com/docs/g1/2.2.4/en/g1/');
  add('E29','单工序付费验证优先','进入','16、21、33、37','推断',analysis,'网页新增分析，参照 BMW 与 GXO 公开案例','2026-11','案例分析',
    '先拿到有预算的单工位测试、验收指标和替代方案成本，再判断能否复制到第二个工位。',
    '工位用例存在的事实有一手披露。优先顺序是新增分析，仍取决于客户预算、处理节拍和现场安全。');
  add('E30','将报价变成真实总成本','验证','16、21、37','推断',analysis,'网页新增验证计划','2026-11','拟访谈与测试',
    '并列记录生产班次、维护、集成、能耗、停机和人工兜底，测算模型即时替换为客户实测值。',
    '设定客户自己的回本门槛。关键变量没有真实输入时，按情景讨论。');
  add('E31','Walker S2 工业产品规格','企业','18、21','事实',checked,'优必选 Walker S2 产品页','页面未标注','产品页快照',
    '工业人形 Walker S2 的规格说明包含自主换电和搬运功能。',
    '属于厂商产品声明。采购前需实测连续运行、节拍与换电对有效产出的影响。',
    'https://www.ubtrobot.com/cn/humanoid/products/walker-s2');

  const judgments = [
    {label:'机会在哪里',title:'先看任务边界清楚的工位',body:'钣金件定位、库内周转箱搬运已有客户披露。工序和验收标准清楚，才能与现有方案按同一口径比较。',refs:['E11','E12'],status:'客户案例已核验 · 优先级为推断'},
    {label:'关键约束',title:'作业时长和人工兜底影响回本',body:'将运行时长、人工接管及维护成本纳入同一份工位账，再判断部署是否划算。',refs:['E19','E30'],status:'商业约束待客户验证'},
    {label:'优先验证事项',title:'追踪一笔付费试点到验收和复购',body:'假设企业先评估精密件送样与单工位集成，用客户预算、验收与复购条件决定是否加投。',refs:['E20','E23'],status:'新增案例推断 · 待访谈'}
  ];

  const layers = [
    {id:'up',name:'上游',title:'核心零部件',summary:'把动力、传感和结构做成稳定可采购的部件。',product:'减速器、丝杠、力传感器、关节结构件',client:'本体厂、关节厂和自动化设备商',barrier:'尺寸一致性、寿命、良率、批次追溯及交期',test:'约定公差和寿命要求，用付费样件与小批复测验证',refs:['E17','E27']},
    {id:'mid',name:'中游',title:'本体与模型',summary:'把零件组装成机器人，并让它学会执行任务。',product:'双足或轮式机器人、控制和感知模型、开发平台',client:'集成商、工厂研发部门、科研机构',barrier:'软硬件联调、任务泛化、生产工程化与售后',test:'在目标工位跨班次复测，记录失败恢复及人工接管',refs:['E17','E18','E25','E28']},
    {id:'down',name:'下游',title:'集成与应用',summary:'把机器人接进客户流程，对实际产出负责。',product:'工位集成、现场运维、机器人即服务（RaaS）',client:'制造工厂、仓储运营商、商业设施',barrier:'现场接口、安全验收、服务覆盖及持续回款',test:'对照既有方案比较节拍、重工、可用率和合同成本',refs:['E11','E12','E17']}
  ];

  const unknown = '未找到可核验公开信息';
  const companies = [
    {name:'绿的谐波',alias:'Leaderdrive',layer:'up',product:'谐波减速器、精密零部件和机电一体化产品',client:'机器人与自动化装备厂（按产品应用归类）',income:'精密传动及相关产品销售',capability:'精密传动件与配套成品的研发制造',gap:'人形专用产品收入、客户集中度及分客户交付量',ref:'E27'},
    {name:'宇树科技',alias:'Unitree',layer:'mid',product:'G1 双足人形及 EDU 开发版',client:'开发者与科研教育（EDU 版定位）',income:'硬件销售，开发版单独询价',capability:'标准版与开发版分层供货',gap:'同口径人形交付、实际客户用途及单机运维',ref:'E25'},
    {name:'智元机器人',alias:'AgiBot',layer:'mid',product:'A2、X2、G2 等，多本体形态',client:'文旅服务、教育及试点客户',income:'面向机构的设备与场景方案（由公开部署推断）',capability:'多款本体及面向场景的产品组合',delivery:'公司披露长隆现场部署逾 300 台，完整交付台账待核',production:'2026-09-24 第 20,000 台下线里程碑（公司披露）',gap:'全量交付、验收、收入与回款对账',ref:'E26'},
    {name:'优必选',alias:'UBTECH',layer:'mid',product:'Walker S2 工业双足人形',client:'工业生产客户（产品定位）',income:'全尺寸人形机器人产品及服务',capability:'厂商规格列示自主换电与搬运功能',delivery:'2025 年全尺寸销量 1,079 台（销售口径）；验收台数待核',revenue:'2025 年全尺寸产品及服务约 8.20 亿元人民币（年报披露）',gap:'单型号验收、工位连续运行及独立毛利',ref:'E24',refs:['E24','E31']},
    {name:'银河通用',alias:'Galbot',layer:'mid',product:'G1 轮式移动与双臂操作',client:'零售、工业和医疗（厂商定位）',income:unknown,capability:'移动底盘与双臂操作集成',gap:'站点验收、复购与实际部署费用',ref:'E28'},
    {name:'Figure AI',alias:'Figure',layer:'mid',product:'Figure 02 全尺寸双足人形',client:'汽车制造工厂，已有 BMW 工序案例',income:unknown,capability:'在 BMW 焊接夹具工序完成钣金件定位',delivery:'客户披露 BMW 现场试点，持续约十个月；交付台数待核',gap:'连续无干预时长、试点合同及规模交付',ref:'E11'},
    {name:'Agility Robotics',alias:'Digit',layer:'mid',product:'Digit 双足移动操作机器人与 Agility Arc',client:'仓储与第三方物流',income:'机器人即服务（RaaS）',capability:'与 AMR、传送带及调度平台协同',delivery:'GXO 公布 SPANX 仓的实际部署；协议总台数待核',order:'GXO 公告多年 RaaS 协议，金额及台数未披露',gap:'单站计费、续约、维护成本和扩站条件',ref:'E12'},
    {name:'GXO Logistics',alias:'GXO 物流',layer:'down',product:'合同物流服务与仓内自动化部署',client:'外包仓内履约的品牌与零售客户',income:'合同物流服务；案例中为机器人采购与应用方',capability:'将 Digit 与 AMR、传送带接入仓内流程',delivery:'GXO 披露 SPANX 仓部署，采购台数待核',order:'与 Agility 签订多年 RaaS 协议（应用方）',gap:'部署增加的净产出、总成本及续约情况',ref:'E12'}
  ];

  const scenarios = [
    {name:'工业上下料',tag:'客户披露 · 工厂试点',line:'先选能清楚验收的重复工位',pain:'冲压件取放或焊接夹具上料重复、劳累，跨班次需保持节拍。',buyer:'生产主管提出需求，工艺与安全团队共定验收，采购签合同。',alternatives:'固定机械臂配夹具。需要跨工位时，对照带抓取机构的自主移动机器人（AMR）与人形。',metrics:'每小时合格件数、定位误差、干预次数、交班与停机恢复。',barrier:'旧设备接口、换型及安全隔离。',question:'同一批工件连续跨班次运行时，合格产出与人工兜底成本各是多少？',refs:['E11','E19']},
    {name:'仓储物流',tag:'客户披露 · 多年服务协议',line:'验证机器人与已有物流设备的交接',pain:'周转箱在移动机器人、人工与传送带之间重复转运。',buyer:'仓库运营负责人、自动化工程及采购。',alternatives:'AMR 加传送带、固定机械臂、人工分拣，以及有移动与抓取需求时的双足方案。',metrics:'峰值箱/小时、交接失败率、异常恢复和每箱成本。',barrier:'拥堵、人机交通组织、异型箱、仓储系统接口。',question:'在哪个交接环节现有 AMR 与固定设备组合仍有人工作业，服务合同按什么交付？',refs:['E12','E19']},
    {name:'商业服务',tag:'原报告分析 · 待验证付费',line:'预算由服务质量和运营成本决定',pain:'导览、零售拿取或重复咨询占用一线人员。',buyer:'门店、园区或商业设施运营负责人。',alternatives:'自助终端、轮式导览、自动售货和现场员工。',metrics:'有效服务完成率、故障恢复、排队时长、可归因收入或节省。',barrier:'客流波动、复杂交互、设备运维和隐私。',question:'新鲜感消退后，谁用运营预算续约，续约依据是什么？',refs:['E26','E28','E19']},
    {name:'科研教育',tag:'产品供应已核 · 复购待验证',line:'把教学采购与生产能力分开看',pain:'课程、实验室与训练需要可维护的硬件及软件接口。',buyer:'实验室负责人或院校采购，教师参与验收。',alternatives:'仿真、低成本机械臂、小型人形或外包数据采集。',metrics:'课程和实验覆盖、开发接口稳定性、备件周期、实际活跃时长。',barrier:'预算集中采购、师资培训、接口与许可限制。',question:'课程预算、科研经费与数采项目里，哪一类有持续的设备更新或服务采购？',refs:['E25','E19']},
    {name:'家庭应用',tag:'原报告分析 · 早期验证',line:'在开放家庭环境中验证可重复任务',pain:'收纳、清洁或辅助照护分散且环境差异大。',buyer:'家庭消费者与照护机构需分别研究。',alternatives:'扫地机器人、家电、家政与照护服务。',metrics:'跨家庭任务成功率、人工接管、长期可用率、退订及安全事件。',barrier:'环境不可控、儿童宠物、隐私及上门维护成本。',question:'能否用低风险单任务证明重复付费，并取得真实使用与退订记录？',refs:['E19']},
    {name:'园区巡检',tag:'原报告机会 · 采购口径待核',line:'按地形和任务选择部署设备',pain:'固定巡检路线耗时，异常点可能需要拍摄、远程确认。',buyer:'运维或安全负责人提出需求，设施部门采购。',alternatives:'固定摄像头、轮式巡检、四足、人工巡查；需要现场操作时再评估带臂方案。',metrics:'路线覆盖、漏报率、现场干预、异常响应与全班次可用性。',barrier:'通信盲区、天气、台阶与设备接入。',question:'巡检合同验收的是到点、识别还是处置，所需设备形态是否相同？',refs:['E19','E20']}
  ];

  const paths = [
    {title:'精密件与加工配套',priority:'优先调研',client:'关节模组厂、本体厂或设备商，需要一致的精密结构件与快速打样。',offer:'壳体、连接件、检测夹具或小批加工，按图报价。',gap:'假设具备通用机械加工。专用公差、过程能力、计量及追溯要验证。',cycle:'先完成样件与复测，再按客户供应商流程评估小批；周期待访谈。',investment:'计量夹具、工艺工程师及质量体系；优先利用已有设备。',acquisition:'访谈模块厂采购与质量工程师，争取一份带公差和测试要求的付费样件单。',stop:'客户无明确预算或验收标准，或达标良率和报价无法覆盖小批成本。',refs:['E20','E27']},
    {title:'特定工位系统集成',priority:'并行小试',client:'制造工厂和仓库，需要处理节拍稳定、边界清楚的搬运工位。',offer:'工位设计、夹具、设备接口与验收运维服务。',gap:'假设具备基础自动化集成。安全责任、接口能力、售后排班与机器人成本需补。',cycle:'勘查、离线测试、现场跨班次验证后再验收；周期与客户共定。',investment:'工艺与控制工程、安全评估、现场维护和备件。',acquisition:'从已有自动化改造场景筛工位，比较机械臂、AMR 与人形，再报价一个试点。',stop:'现有方案完成同等验收且总成本更低，或人工接管和停机超出客户容忍。',refs:['E11','E12','E20']},
    {title:'测试、数据与工具链配套',priority:'条件满足再验证',client:'本体、部件厂及第三方实验室，需要可重现的可靠性测试和工位记录。',offer:'先尝试测试夹具、台架及试验记录；软件与数据服务由有资质伙伴补齐。',gap:'机械工装能力为假设。测试规范、数据授权、工程软件与算法能力待确认。',cycle:'用单一部件的重复性测试证明交付价值，按客户质量流程复测。',investment:'计量设备、可靠性工程师；软件和数据团队随付费需求评估。',acquisition:'与部件工程师或第三方实验室共定试验记录模板，验证首次付费需求。',stop:'客户可以内部完成且无外包预算，或数据权利和验收责任无法明确。',refs:['E18','E20']}
  ];

  const gaps = [
    {level:'高影响',title:'谁下单、谁付费、谁续约？',detail:'拿带预算和采购条件的方案单，问清重复采购触发条件、尾款比例及账期。',refs:['E23','E29']},
    {level:'高影响',title:'工位通过验收了吗？',detail:'要求班次日志与验收记录，分别读累计工时、连续无干预时长和人工接管次数。对比机械臂或 AMR。',refs:['E11','E19']},
    {level:'高影响',title:'全生命周期花了多少钱？',detail:'索要设备、集成、安全改造、维护、能耗、替代方案和增量人工成本，用同一班次口径复算。',refs:['E21','E30']},
    {level:'高影响',title:'出货、下线、验收和回款各是多少？',detail:'以序列号和客户项目串联订单、出厂、到货、验收、收入确认及回款，排查关联采购。',refs:['E23','E26']},
    {level:'一般补充',title:'市场数据的分母与原始链接',detail:'补原始问卷、样本分类与报告附件，核对中标主体与部署用途的分母。',refs:['E16','E22']},
    {level:'一般补充',title:'补部件成本和许可版本',detail:'按机型收集总成与子件报价，逐组件检查开源条款和数据授权。',refs:['E17','E18']}
  ];

  const modelFields = [
    {key:'device',name:'设备价格',unit:'万元',max:200,step:0.1},
    {key:'setup',name:'一次性集成改造',unit:'万元',max:100,step:0.1},
    {key:'jobs',name:'可替代岗位',unit:'个全职当量',max:20,step:0.1},
    {key:'labor',name:'每岗完全人工成本',unit:'万元/年',max:50,step:0.1},
    {key:'rate',name:'有效替代比例',unit:'%',max:100,step:1},
    {key:'maintenance',name:'维护',unit:'万元/年',max:80,step:0.1},
    {key:'energy',name:'能耗',unit:'万元/年',max:40,step:0.1},
    {key:'other',name:'增量人工及其他',unit:'万元/年',max:80,step:0.1}
  ];
  const modelPresets = {
    '悲观':{device:45,setup:20,jobs:1.5,labor:15,rate:45,maintenance:9,energy:2,other:4},
    '基准':{device:30,setup:10,jobs:2,labor:15,rate:80,maintenance:4,energy:1,other:3},
    '乐观':{device:24,setup:8,jobs:2.5,labor:15,rate:90,maintenance:3,energy:1,other:2}
  };
  return {dates:{report:'2026-11-15',site:date}, checked, unknown, evidence, marketRows, judgments, layers, companies, scenarios, paths, gaps, modelFields, modelPresets};
})();
