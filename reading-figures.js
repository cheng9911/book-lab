// Parameter diagrams. Dimensions in the captions belong to the example, not the drawing.
const readingFigures=(()=>{
 const sea='#00695f',gold='#b3531b',ink='#183e40',muted='#567370',pale='#b6cdc6'
 const {PI,sin,cos,sqrt,exp,abs,hypot,atan2}=Math,rad=PI/180
 const fmt=x=>Number(x.toFixed(3))
 const rect=(x,y,w,h,c='#e0eee9')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="5"/>`
 const line=(a,b,c=sea,w=4,dash='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`
 const dot=(a,c=sea,r=6,fill='white')=>`<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="3"/>`
 const label=(x,y,t,c=ink,s=16,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${s}" fill="${c}">${t}</text>`
 const path=(pts,col=sea,w=3)=>`<polyline fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" points="${pts.join(' ')}"/>`
 function panel(x,y,w,h,t,c=sea){return rect(x,y,w,h,c===sea?'#e2f1ea':'#fff0e1')+label(x+w/2,y+h/2+6,t,c,17)}
 function arm(x,right){
   const o=[x,170],p=[x+112,58],e=right?[x+112,170]:[x,58]
   return line([x-19,170],[x+151,170],pale,1)+line([x,190],[x,22],pale,1)+line(o,[x+112,58],pale,2,'4 6')+
    line(o,e,sea,10)+line(e,p,gold,10)+dot(o,ink,8)+dot(e,ink,7)+dot(p,gold,6,'#ffcc86')+
    label(x+117,41,'笔尖',gold)+label(e[0]+(right?26:22),e[1]+(right?-9:26),'肘')+label(x+56,206,right?'0°，90°':'90°，−90°')
 }
 // Desktop and compact diagrams share the same viewBox.
 // Compare the current value with the entire admissible parameter interval.
 const bend=a=>abs(a)<1e-7?a/2:(1-cos(a))/a
 function response(title,param,quantity,unit,evaluate,why){
   const [name,lo,hi,,,suffix]=param
   const grid=Array.from({length:161},(_,i)=>lo+i*(hi-lo)/160)
   const ys=grid.map(evaluate),low=Math.min(0,...ys),high=Math.max(0,...ys)
   const x=t=>82+399*(t-lo)/(hi-lo),y=v=>174-127*(v-low)/(high-low||1)
   return {title,param,display:t=>{
     const v=evaluate(t),readout=quantity+' '+fmt(v)+' '+unit
     return [label(255,23,readout,sea,19)+
       line([82,47],[82,174],pale,2)+line([82,y(0)],[481,y(0)],muted,1)+
       label(73,52,fmt(high),muted,14,'end')+label(73,179,fmt(low),muted,14,'end')+
       path(grid.map((a,i)=>[x(a),y(ys[i])]))+
       line([x(t),y(v)],[x(t),184],gold,1.5,'4 4')+dot([x(t),y(v)],gold,5)+
       label(82,208,lo,muted)+label(481,208,hi,muted)+label(282,208,name+' / '+suffix.trim()),
       name+' '+fmt(t)+suffix+'，'+readout+'。'+why]
   }}
 }
 const data={
 lmiPlotRate:response('慢工况决定共同衰减率',['衰减率',0,1,.6,.05,' s⁻¹'],'慢工况残差','s⁻¹',t=>2*t-1.4,'慢工况为−0.7，严格衰减要求残差为负，零点是边界。'),
 lmiPlotCoupling:response('耦合怎样消耗正定余量',['耦合',-2,2,1,.05,' 无量纲'],'舒尔补','无量纲',t=>2-t*t,'右下块为1。余量变号时矩阵从正定经过奇异再变成不定。'),
 lmiPlotBarrier:response('逼近可行区边界的代价',['变量',.05,1.95,1,.05,' 无量纲'],'障碍值','无量纲',t=>-Math.log(t*(2-t)),'两个对角元为x和2−x。中点的行列式最大，越靠近两端代价越高。'),
 lmiPlotCondition:response('重新分配两个对角元',['变量',0,1,1,.05,' 无量纲'],'条件数','倍',t=>(5-t)/(1+t),'限定在零到一，最大特征值仍为5−x，不能任意把两者调成相等。'),
 lmiPlotBalance:response('相似缩放中相反的趋势',['尺度',.125,1.5,.5,.025,' 倍'],'二范数','倍',t=>Math.max(4*t,1/t),'两条非对角通道分别变成4d与1/d，在交点达到最低峰值。'),
 lmiPlotCompletion:response('补零会不会破坏正定',['未知项',-.1,1.1,.64,.01,' 无量纲'],'行列式','无量纲',t=>.1296-(t-.64)*(t-.64),'其余顺序主子式已为正。行列式在0.64最大，在0.28和1处为零。'),
 lmiPlotSwitch:response('一秒内两种模式各跑多久',['慢模式时间',0,1,.5,.05,' s'],'末态','无量纲',t=>exp(2*t-3),'初值为1，余下时间用快模式。标量指数可相乘，矩阵系统还要看切换次序。'),
 lmiPlotSector:response('立方项何时压过线性衰减',['状态',-1.2,1.2,.8,.05,' 无量纲'],'瞬时系数','s⁻¹',t=>t*t-1,'在零点按连续极限取值。绝对值超过1时系数变正，原局部证书不能外推。'),
 lmiPlotPeak:response('两个稳定极点仍有暂态放大',['时间',0,6,1,.05,' s'],'第一分量','无量纲',t=>4*t*exp(-t),'从第二分量为1出发，耦合系数4使第一分量在1秒时越过单位限值。'),
 lmiPlotRadius:response('扰动半径侵蚀衰减率',['半径',0,3,1,.1,' s⁻¹'],'最坏衰减率','s⁻¹',t=>2-t,'取与状态同向的最坏扰动，半径达到2时已经没有严格衰减。'),
 lmiPlotReturn:response('圆形外包何时落进方框',['时间',0,3,.7,.01,' s'],'外包半径','无量纲',t=>sqrt(2)*exp(-.5*t),'半径不超过1就能保证进入目标正方形，实际轨迹可能更早到达。'),
 lmiPlotEnergy:response('扰动能量与可达半径',['输入能量',0,4,1,.05,' 归一值'],'半径上界','归一值',t=>.5*sqrt(t),'零初态且衰减系数为2。能量增加四倍，半径上界只增加一倍。'),
 lmiPlotInitial:response('关掉输入后初态释放的能量',['初值',-3,3,2,.1,' 归一值'],'输出能量','归一值',t=>2.25*t*t,'输出为3x且衰减率为2。初值反号改变响应符号，积分能量保持不变。'),
 lmiPlotGain:response('一阶通道的峰值在何处',['角频率',0,12,0,.1,' rad/s'],'幅值','倍',t=>3/hypot(2,t),'传递函数为3/(s+2)，这里能由分母单调性证明峰值。一般扫频只能给下界。'),
 lmiPlotFeedback:response('从替换变量还原反馈方向',['变量Y',-6,1,-4,.1,' 归一值'],'闭环极点','s⁻¹',t=>1+t/2,'固定Q为2并取正号反馈。Y等于−2时极点在原点，严格稳定性消失。'),
 lmiPlotLimit:response('椭球上的最大控制幅值',['状态',-2,2,1.5,.05,' 归一值'],'输入幅值','归一值',t=>2*abs(t),'反馈为−2x。初值处的3并不覆盖整个椭球，两个端点都要4。'),
 lmiPlotCost:response('压低位置误差与节省驱动',['增益',.25,6,2,.05,' s⁻¹'],'总代价','归一值',t=>.5/t+t/8,'增益很小时位置误差持续更久，增益很大时驱动代价占主导。'),
 lmiPlotClosed:response('设计后的真实扰动增益',['增益',-5,-1.2,-3,.1,' 归一值'],'峰值增益','倍',t=>1/abs(1+t),'只在稳定区间绘制。K趋近−1时衰减消失，不能把公式延伸到不稳定一侧。'),
 lmiPlotSaturate:response('静态饱和非线性的输入输出',['输入',-3,3,2,.1,' 归一值'],'输出','归一值',t=>Math.max(-1,Math.min(t,1)),'输入越过单位幅值后斜率变零。比较0.5和2处的输出输入比。'),
 lmiPlotIntegral:response('累加每一段的供给',['时间',0,2,2,.05,' s'],'积分余额','归一值',t=>t<=1?4*t:4-2.25*(t-1),'第一秒积累4，第二秒消耗2.25。要求每个截止时刻非负时，改变顺序会影响结论。'),
 lmiPlotNoise:response('均值收缩时二阶矩会怎样',['噪声系数',0,1,.7,.01,' 倍'],'二阶矩倍率','倍',t=>.64+t*t,'标称系数固定为0.8，独立标准化噪声幅值超过0.6后均方增长。'),
 lmiPlotStochastic:response('让名义项归零的代价',['反馈K',-1.5,.3,-.6,.05,' 倍'],'二阶矩倍率','倍',t=>2*(t+.6)*(t+.6)+.72,'独立单位方差噪声同时放大控制项。把增益调到−1.2会使倍率超过1。'),
 lmiPlotDelay:response('时滞证书的最大特征值',['延迟系数',-3,3,1,.1,' 归一值'],'最大特征值','归一值',t=>abs(t)-2,'固定P为1、R为2。证书要求最大特征值严格为负，越界只能说明本检验未通过。'),
 lmiPlotRoundoff:response('改变坐标对噪声的影响',['正尺度',1,5,2,.05,' 倍'],'输出噪声方差','归一值',t=>.01*t*t,'尺度小于2虽减少输出噪声，却违反本例内部状态的均方根上界。'),
 robustPlotWorst:response('一组稳定模型也会超出规格',['参数偏差',-1,1,1,.05,' s⁻¹'],'峰值','倍',t=>1/(2-t),'最大允许增益为0.8。偏差超过0.75后仍稳定，却越过性能线。'),
 robustPlotDirection:response('单轴测试漏掉的方向',['输入角',-90,90,45,1,' °'],'输出长度','倍',t=>sqrt(5+4*sin(2*t*rad)),'输入单位向量的两分量为余弦和正弦。转到−45度再比较一次。'),
 robustPlotMinimum:response('危险方向与耦合大小',['耦合',-1.5,1.5,.8,.05,' 无量纲'],'最小特征值','无量纲',t=>1-abs(t),'对角都是1。达到零后不能再保证严格正定。'),
 robustPlotZero:response('在传输零点改变输入方向',['输入角',0,180,90,1,' °'],'响应长度','倍',t=>abs(sin(t*rad)),'在s等于1处第一通道消失，第二通道仍然通过。这里考察矩阵作用，不是正弦频响。'),
 robustPlotGramian:response('共享极点的脉冲响应能量',['衰减率',.5,6,2,.1,' s⁻¹'],'平方范数','归一值',t=>125/(2*t),'共享状态下输入平方和为5，输出平方和为25。此处给出范数的平方。'),
 robustPlotHamilton:response('峰值边界与纯虚根',['试探γ',.8,3,1.5,.05,' 倍'],'特征值平方','s⁻²',t=>4-9/(t*t),'值为负时存在纯虚根，恰为零时碰到直流峰值。'),
 robustPlotDirect:response('代数回路何时不能唯一求解',['控制增益',0,1,.49,.01,' 倍'],'回差系数','无量纲',t=>1-2*t,'对象直通为2且用带符号的正反馈。系数为零时即使右端也为零，解仍不唯一。'),
 robustPlotSensitivity:response('输出端扰动的衰减',['控制增益',0,4,2,.1,' 倍'],'灵敏度','倍',t=>1/(1+4*t),'对象为4，单位负反馈。输入端同幅扰动还要经过对象。'),
 robustPlotBudget:response('两项各自合格仍可能超标',['驱动',0,2,1.6,.05,' V'],'联合长度','倍',t=>hypot(.8,t/2),'误差已用掉0.8，驱动按2伏归一。联合长度达到1时仅允许1.2伏。'),
 robustPlotWeight:response('权重的倒数才是容许包络',['角频率',0,60,10,.5,' rad/s'],'容许误差','倍',t=>hypot(t,.1)/hypot(.5*t,10),'若加权灵敏度要求小于1，低频允许约百分之一，高频渐近于2。'),
 robustPlotPhase:response('全通因子吃掉的相位',['角频率',0,40,10,.5,' rad/s'],'额外滞后','°',t=>2*Math.atan(t/20)/rad,'零点为20。即使幅值没有变化，原相位裕量仍会被压缩。'),
 robustPlotGram:response('两个能量尺度相等的位置',['变换系数',.25,1,.5,.01,' 倍'],'两量之差','归一值',t=>8*t*t-.5/(t*t),'状态变换后两项分别是8t²和0.5/t²。过零时两者均为2。'),
 robustPlotSmall:response('达到小增益边界的常数扰动',['正反馈δ',0,3,1.98,.01,' 归一值'],'闭环极点','s⁻¹',t=>t-2,'扰动达到2时极点碰到原点。这里画一族实常数，不能代替整个动态扰动集合的证明。'),
 robustPlotRobust:response('误差怎样放大加权性能',['误差项',0,.85,.6,.01,' 倍'],'最坏增益','倍',t=>.55/(1-t),'固定名义项0.55，允许最坏相位。稳定所需的条件与性能预算分别检查。'),
 robustPlotLower:response('下端反馈对外部映射的影响',['反馈K',-1,1.5,1,.05,' 倍'],'闭合增益','倍',t=>2+12*t/(1-.5*t),'因内部通道直通为0.5，K接近2时不能再把消元当作良态计算。'),
 robustPlotRepeat:response('重复参数不能独立取值',['参数δ',-1,1,0,.05,' 倍'],'实际增益','倍',t=>1-t*t,'保留同一参数的平方，最大值只到1。独立参数一正一负会错误地给出2。'),
 robustPlotStructured:response('缩放后两条通道谁更大',['缩放d',.1,1,.25,.01,' 倍'],'范数上界','倍',t=>Math.max(8*t,.5/t),'两个独立复标量块允许对角缩放。还需构造致奇异扰动才能证明上界可达。'),
 robustPlotFit:response('拟合缩放会损失多少裕量',['缩放d',.1,1,.4,.01,' 倍'],'频点上界','倍',t=>Math.max(1.8*t,.2/t),'理想交点在三分之一，拟合后的缩放要重新检查全频带。'),
 robustPlotYoula:response('稳定参数与控制器本身的极点',['常数Q',-4,-.1,-3,.1,' 归一值'],'控制器极点','s⁻¹',t=>-1-t,'对象为1/(s+1)。控制器自身可以不稳定，判断互连还应看所有闭环通道。'),
 robustPlotRiccati:response('求根后还要选择稳定分支',['候选X',-2,4,3,.1,' 归一值'],'代数残差','归一值',t=>2*t-t*t+3,'残差在−1和3都为零。只有后者使闭环极点1−X为负。'),
 robustPlotFactor:response('直流剩余与严格增益界',['试探γ',.1,.5,.25,.01,' 倍'],'直流剩余','平方值',t=>t*t-.04,'频率响应峰值为0.2。看剩余的正负判断能否构造严格的谱因子。'),
 robustPlotLqr:response('初始偏差怎样进入最优代价',['初态',-3,3,2,.1,' 归一值'],'最优代价','归一值',t=>3*t*t,'稳定解为3，初值加倍会使代价增加到四倍。'),
 robustPlotMargin:response('观测反馈对执行增益的敏感性',['执行增益',.97,1.03,.99,.001,' 倍'],'常数项','s⁻²',t=>1.21*t-1.2,'一次项系数固定为正，常数项为负时必有正实根。注意显示结果经过舍入。'),
 robustPlotCouple:response('两个稳定解怎样通过耦合检验',['试探γ',1.1,3,2,.05,' 倍'],'耦合比','倍',t=>1/(t*t-1),'本例两个解均为γ除以根号下γ平方减一。乘积除以γ平方必须严格小于1。'),
 robustPlotEntropy:response('靠近性能边界的熵代价',['奇异值',0,1.99,1.9,.01,' 倍'],'密度','归一值',t=>-4*Math.log(1-t*t/4),'固定γ为2，单个奇异值逼近上界时密度急剧增大。'),
 robustPlotTracking:response('纯比例跟踪的残余误差',['比例增益',0,120,99,1,' 倍'],'直流灵敏度','倍',t=>1/(1+t),'对象直流增益为1。有限比例增益无法彻底消除阶跃稳态误差。'),
 robustPlotFilter:response('在信号失真和噪声之间折中',['滤波增益',0,1,.5,.01,' 倍'],'最坏增益','倍',t=>hypot(1-t,t),'两个输入归一尺度相同，中点将两种代价平衡。'),
 robustPlotReduction:response('降阶后能否保留性能',['加权误差',0,.6,.15,.01,' 倍'],'性能上界','倍',t=>.72/(1-t),'上限为0.9，严格预算要求误差小于0.2。上界超限时仍可另算真实闭环。'),
 robustPlotCoprime:response('相同回路乘积能否保持裕量',['对象增益',1,12,2,.1,' 倍'],'互质裕量','倍',t=>2*t/(1+t*t),'保持控制器增益为对象增益的倒数。回路乘积恒为1，互质裕量仍会变化。'),
 robustPlotCrossover:response('提升交越频率的代价',['交越频率',0,20,10,.1,' rad/s'],'额外滞后','°',t=>2*Math.atan(t/10)/rad,'右半平面零点为10，交越频率达到零点频率时额外滞后已达直角。'),
 robustPlotWinding:response('很小的逐频距离也可能误导',['角频率',0,5,0,.1,' rad/s'],'逐频距离','倍',t=>.1/sqrt(1.01+t*t),'第二个对象含不稳定极点。绕数条件不成立，ν间隙取1。'),
 robustPlotChord:response('实常数对象的弦距离',['第二增益',0,8,3,.1,' 倍'],'弦距离','倍',t=>abs(t-2)/sqrt(5*(1+t*t)),'第一个增益固定为2。分母的归一化说明相同增益差可以对应不同距离。'),
 robustPlotAngle:response('对象和控制器共用角预算',['对象距离',0,.5,.1,.01,' 倍'],'剩余角','°',t=>30-(Math.asin(t)+Math.asin(.2))/rad,'当剩余角不再为正，这份证书不能保证稳定。角度不能直接当成裕量。'),
 robustPlotToeplitz:response('两个相等的输出样本能否实现',['样本幅值',0,.9,.7,.01,' 倍'],'矩阵行列式','归一值',t=>1-3*t*t+t*t*t*t,'输入为单位脉冲。幅值0.7通过前缀能量测试，矩阵却出现负方向。'),
 robustPlotMixed:response('只允许实数扰动时的回差',['实参数',-1,1,.5,.05,' 倍'],'回差模','倍',t=>hypot(1,2*t),'在该频点取M为2j，任意实扰动都不能把模降至零。'),
 siGraphTurn:response('转动工具轴取水平分量',['转角',-180,180,60,5,' °'],'水平投影','mm',t=>100*cos(t*rad),'正向从基座正x轴逆时针旋转，工具伸长100毫米。'),
 siGraphPole:response('中间角与姿态退化',['中间角',0,180,90,2,' °'],'正弦绝对值','倍',t=>abs(sin(t*rad)),'取工具轴在基座水平面的投影长度。两端为零时不能按方位角单独解首角。'),
 siGraphTrace:response('旋转矩阵的迹',['主转角',0,180,120,2,' °'],'矩阵迹','无量纲',t=>1+2*cos(t*rad),'接近零角和半圈，迹随角度变化很慢，读角会对舍入敏感。'),
 siGraphHalf:response('单位四元数的标量部',['转角',0,360,180,5,' °'],'标量部','无量纲',t=>cos(t*rad/2),'分量连续穿过零。转满一圈后符号反转，物理姿态回到起点。'),
 siGraphFold:response('两杆腕心到基座的距离',['相对肘角',0,180,90,2,' °'],'半径','mm',t=>sqrt(130000+120000*cos(t*rad)),'仅看300与200毫米两杆的腕心，未计工具。注意内外边界。'),
 siGraphElbow:response('两杆逆解的正肘支',['腕心半径',100,500,300,5,' mm'],'肘角','°',t=>Math.acos(Math.max(-1,Math.min(1,(t*t-130000)/120000)))/rad,'两杆长300和200毫米，以余弦定理求解。另一支取相反角。'),
 siGraphSingular:response('平面臂的面积缩放',['相对肘角',-180,180,90,5,' °'],'行列式绝对值','m²',t=>.06*abs(sin(t*rad)),'杆长0.3和0.2米，单位轴速面积映射在两杆共线时退化。'),
 siGraphNull:response('零空间重新分配',['第一轴附加速度',-6,4,-3,0.5,' mm/s'],'第二轴总速','mm/s',t=>2-t,'第一轴总速为2加滑块值，两轴合速始终为4。检查第二轴是否超限。'),
 siGraphDamp:response('弱方向的阻尼代价',['阻尼',0,0.1,0.03,0.001,' 无量纲'],'所需轴速','归一化',t=>.001/(.0001+t*t),'奇异值0.01，指令0.1。把纵轴值乘0.01才是得到的末端速度。'),
 siGraphIter:response('迭代稳定边界',['步长乘增益',0,0.8,0.2,0.01,' 无量纲'],'下步误差','mm',t=>4*(1-4*t),'当前误差4毫米，局部映射为2。负值表示越过目标，绝对值大于4表示发散。'),
 siGraphOrient:response('叉乘误差的盲点',['实际角差',0,180,170,2,' °'],'叉乘误差','无量纲',t=>sin(t*rad),'试比较10度和170度，再观察半圈处为何要补查旋转矩阵的迹。'),
 siGraphOffset:response('力矩随作用点变化',['指尖水平偏置',-200,200,100,5,' mm'],'腕部力矩','N·m',t=>.02*t,'竖直向上20牛，腕部平动功率1瓦，转速每秒1弧度。偏置过零时转动功率也换号。'),
 siGraphProgress:response('三次时间律的进度',['已用时间',0,600,150,5,' ms'],'位置','mm',t=>120*(3*(t/600)**2-2*(t/600)**3),'对照匀速的每毫秒0.2毫米。两者中点位置相同，速度不同。'),
 siGraphQuintic:response('五次曲线的速度',['已用时间',0,600,300,5,' ms'],'速度','mm/s',t=>6000*(t/600)**2*(1-t/600)**2,'120毫米静止起停，两端加速度为零。检查峰速是否超过350毫米每秒。'),
 siGraphNormal:response('过弯的加速度预算',['进给速度',0,300,200,5,' mm/s'],'法向加速度','mm/s²',t=>t*t/40,'半径40毫米。总加速度上限1250时，法向分量单独超限就必须降速。'),
 siGraphMotor:response('电压与电流共同限矩',['电机转速',0,240,200,2,' rad/s'],'可用转矩','N·m',t=>.1*Math.min(4,(24-.1*t)/2),'母线24伏，电阻2欧，限流4安。转折点以上受反电势约束。'),
 siGraphPwm:response('双极性调制',['正压占比',0,100,75,1,' %'],'平均电压','V',t=>24*(t/50-1),'在正负24伏间切换。占比低于一半时平均电压为负。'),
 siGraphBus:response('制动能量回到电容',['回收净能量',0,5,2,0.05,' J'],'终电压','V',t=>sqrt(2304+200*t),'初压48伏、电容0.01法。把滑块调到50伏对应的储能余量。'),
 siGraphCurrent:response('锁轴电流建立',['时间',0,12,2,0.1,' ms'],'电流','A',t=>6*(1-exp(-t/2)),'理想锁轴时间常数2毫秒，未计限流。旋转后还要扣反电势。'),
 siGraphMatch:response('惯量匹配',['减速比',1,40,10,1,' 倍'],'电机转矩','N·m',t=>.01*t+1/t,'负载与转子惯量之比100，输出角加速度10。分别比较速比5、10、20。'),
 siGraphCount:response('差分测速的最小档位',['窗口',1,20,10,1,' ms'],'一格对应速度','rad/s',t=>1/t,'每格0.001弧度。长窗口细化速度档位，但急停后的读数也会更迟归零。'),
 siGraphEcho:response('超声往返时间',['扣延迟后时间',0,12,6,0.1,' ms'],'单程距离','m',t=>.1715*t,'声速每秒343米，测得的是往返时间。'),
 siGraphAge:response('低频更新与高速伺服处理',['等待下一帧',0,40,40,1,' ms'],'目标移动','mm',t=>.08*(35+t),'处理已经耗时35毫秒，目标每秒80毫米。右端表示新帧抵达前一刻。'),
 siGraphBudget:response('检查实时截止期',['总线等待',0,400,300,5,' μs'],'周期余量','μs',t=>230-t,'周期1000微秒，基础开销770微秒。余量为负代表错过当前截止期。'),
 siGraphGravity:response('从水平量角的重力补偿',['杆角',0,180,60,2,' °'],'保持力矩','N·m',t=>7.848*cos(t*rad),'两千克负载，力臂原长0.4米。越过竖直位置后力矩反号。'),
 siGraphCoupling:response('肘角改变交叉惯量',['肘角',0,180,90,2,' °'],'交叉惯量','kg·m²',t=>.08+.12*cos(t*rad),'两杆无质量，端点负载2千克。仅第二轴从静止加速5时，第一轴所需矩为纵轴值的5倍。'),
 siGraphLever:response('同一转臂的外载反向',['工具向上输出',-8,8,4,0.5,' N'],'驱动矩','N·m',t=>7.2+.5*t,'水平起动基线7.2牛米，力臂0.5米。滑到负4牛比较反向工艺力。'),
 siGraphScale:response('时间缩放的三类力矩',['速度倍率',0.1,1.5,0.5,0.01,' 倍'],'所需转矩','N·m',t=>8*t*t+2*t+6,'动态项8、黏性项2、重力6。试找不超过10牛米的最大速度倍率。'),
 siGraphEffective:response('末端沿切向推移',['有效力臂',0.1,0.6,0.4,0.01,' m'],'等效质量','kg',t=>.2/(t*t),'轴惯量0.2千克平方米。短力臂的末端在同样切向力下加速更慢。'),
 siGraphDamping:response('惯量增加对阻尼的影响',['关节惯量',0.2,2,0.5,0.05,' kg·m²'],'阻尼比','无量纲',t=>8/(2*sqrt(50*t)),'保持位置增益50、速度反馈8。换装负载后需要重新检查极点。'),
 siGraphFeed:response('参考重力与当前重力',['当前角',0,120,50,1,' °'],'前馈缺口','N·m',t=>10*cos(t*rad)-5,'参考角60度，预先给5牛米。缺口为正表示仍需反馈补足。'),
 siGraphClip:response('逆动力学与执行器饱和',['转矩上限',1,4,2.2,0.1,' N·m'],'实际角加速度','rad/s²',t=>(Math.min(t,2.5)-2)/.5,'虚拟加速度为1，偏置2牛米，惯量0.5。上限低于偏置时实际加速度反向。'),
 siGraphBound:response('扰动界与耗散',['切换系数',0,1,0.6,0.02,' 无量纲'],'储能导数上界','归一化',t=>-.5-(t-.4)*.5,'取组合误差绝对值0.5、线性增益2、扰动界0.4。当前点的负值不等于全域裕量。'),
 siGraphWall:response('串联柔顺',['环境刚度',1,200,80,1,' N/mm'],'平衡压力','N',t=>20*t/(20+t),'机器人刚度20牛每毫米，指令压入1毫米。环境越硬，稳态压力越接近20牛。'),
 siGraphElastic:response('杠杆比与工具柔顺',['力臂',0,0.6,0.4,0.01,' m'],'端移','mm',t=>50*t*t,'关节刚度200牛米每弧度，切向力10牛。减半力臂再比较位移。'),
 siGraphImpedance:response('质量与临界阻尼',['目标质量',0.5,10,2,0.1,' kg'],'临界阻尼','N·s/m',t=>2*sqrt(2000*t),'刚度固定2000牛每米。虽然10牛静态都让开5毫米，临界阻尼随质量改变。'),
 siGraphPress:response('离散调力的一步误差',['位移增益',0,0.06,0.01,0.001,' mm/N'],'新力差','N',t=>4*(1-50*t),'初始力差4牛，环境刚度50牛每毫米。系数过大会越过目标并放大误差。'),
 siGraphForceDecay:response('压力误差指数衰减',['接触时间',0,1000,200,10,' ms'],'力差','N',t=>10*exp(-t/200),'速度环理想，时间常数200毫秒。若开始限速，实际误差下降更慢。'),
 siGraphLeak:response('接触法向估计偏差',['角误差',-20,20,5,1,' °'],'切向泄漏','N',t=>10*sin(t*rad),'法向给力10牛，观察角度偏差反号后切向意外作用如何改变。'),
 siGraphImage:response('侧向平移的像点速度',['相机右移速度',-0.1,0.1,0.05,0.005,' m/s'],'横向像速','px/s',t=>-1600*t,'焦距800像素，目标深度0.5米，物体静止。方向相反来自相机坐标变化。'),
 siGraphStereo:response('双目视差与测距',['视差',10,100,40,1,' px'],'深度','m',t=>80/t,'基线0.1米，焦距800像素。比较10和40像素附近的单像素变化。'),
 siGraphEstimate:response('错估深度与过冲',['深度估计比',0.25,4,2,0.05,' 倍'],'更新后残差','px',t=>20*(1-.6*t),'初始偏右20像素，采样周期与增益之积为0.6。负值代表越过目标。'),
 siGraphHybrid:response('对数深度的纠偏方向',['当前深度',0.2,1,0.6,0.01,' m'],'前进速度','m/s',t=>t*Math.log(t/.4),'目标深度0.4米，增益每秒1。太靠近目标时速度应反向。'),
 siGraphBicycle:response('转角和可行半径',['前轮转角',5,45,30,1,' °'],'最小半径','m',t=>1.2/Math.tan(t*rad),'轴距1.2米。停车时即使改变轮角也不能原地改变车头方向。'),
 siGraphLane:response('变道长度与曲率',['纵向距离',2,6,3,0.1,' m'],'最大曲率','1/m',t=>6/(t*t),'横移1米的三次曲线。半径下限2米对应曲率上限每米0.5。'),
 siGraphPark:response('车头方向与接近速度',['方位差',0,180,120,2,' °'],'距离变化率','m/s',t=>-.2*cos(t*rad),'前进速度0.2米每秒。方位差超过直角时盲目前进会远离目标。'),
 siGraphOdom:response('按圆弧更新轮程',['右轮程',-0.1,0.5,0.3,0.01,' m'],'侧移','mm',t=>500*(t+.1)*bend((t-.1)/.4),'左轮走0.1米，轮距0.4米，初始航向为零。左右相等时走直线。'),
 siGraphWidth:response('旋转时的车身投影',['车身角',0,90,30,1,' °'],'占宽','m',t=>sin(t*rad)+.4*cos(t*rad),'车长1米、宽0.4米。通道宽0.6米，检查哪个角度开始碰壁。'),
 siGraphMiss:response('漏掉窄通道的概率',['独立样本',0,500,100,1,' 个'],'漏采率','%',t=>100*.99**t,'每次有百分之一机会命中。命中一次仍不保证整条路径连通。'),
 siGraphRepulse:response('障碍物的局部排斥',['净距离',0.25,1.25,0.5,0.01,' m'],'斥力','归一化',t=>Math.max(0,1/t-1)/(t*t),'影响距离1米，强度1。进入近场后斥力陡增，检查规划步幅。'),
 siGraphPinv:response('可行解中的最小范数',['零空间系数',-2,2,0,0.1,' 无量纲'],'平方和','归一化',t=>5+5*t*t,'取第一轴1加两倍系数、第二轴2减系数，约束始终满足，代价却有唯一极小。'),
 siGraphEnergy:response('匀速提升的功与势能',['抬升时间',0,5,3,0.1,' s'],'机械功','J',t=>1.962*t,'质量2千克，竖直匀速每秒0.1米，不计损失。停车后继续支撑不再增加机械功。'),
 siGraphLoop:response('比例反馈与静差',['比例增益',0,20,3,0.5,' 倍'],'单位阶跃静差','无量纲',t=>1/(1+t),'对象直流增益为一，无测量偏置。静差趋小不能代替稳定裕度检查。'),
 siGraphBracket:response('四步流动的二阶净位移',['每步时长',0,0.5,0.1,0.01,' s'],'侧移','归一化',t=>t*t,'前进、侧向、退回、反向侧动。起点横坐标零，最后一步的侧向场为零。'),
 siGraphPriority:response('两个候选节点谁先出队',['A的剩余估计',0,8,3,0.5,' 代价'],'A与B估价差','代价',t=>4+t-6,'A已走4，B总估价6。差为正时先选B，零时需另定平局规则。'),
 siDelay:{title:'小车未停 · 旧位置与闭爪时的零件',param:['曝光到闭爪',0,150,75,1,' ms'],display:t=>{
   const x=70+2.5*t
   return [rect(20,80,100,66)+line([40,112],[480,112],pale,3)+line([70,65],[70,157],sea,4)+dot([x,112],gold,10)+label(100,40,'夹爪 300 mm',sea)+label(260,194,'零件 '+fmt(300+.08*t)+' mm',gold),'延迟 '+t+' ms，落后 '+fmt(.08*t)+' mm。'+(t<=25?'在 ±2 mm 范围内。':'超出 ±2 mm。')+' 仅考虑 80 mm/s 匀速。']
 }},
 siBase:{title:'伸长量不变 · 底座朝向与工具位置',param:['底座航向',0,180,90,1,'°'],display:t=>{
   const p=[260+145*cos(t*rad),176-145*sin(t*rad)]
   return [line([40,176],[480,176],pale,2)+line([260,18],[260,200],pale,2)+line([260,176],p,sea,8)+dot([260,176],ink,9)+dot(p,gold,7)+label(430,205,'厂房 x')+label(159,38,'厂房 y 向上'),'航向 '+t+'°，尖端 ('+fmt(400+300*cos(t*rad))+', '+fmt(200+300*sin(t*rad))+') mm，距底座始终 300 mm。']
 }},
 siReach:{title:'两杆臂 · 目标半径与两支肘角',param:['目标半径',0,550,60,5,' mm'],display:d=>{
   const c=(d*d-130000)/120000,q=abs(c)<=1?Math.acos(c):null,O=[135,110],P=[135+.19*d,110]
   let s=dot(O,sea,95,'#e5f3ee')+dot(O,pale,19,'white')
   if(q!==null){const x=(d*d+50000)/(2*d),y=sqrt(Math.max(0,90000-x*x));for(const a of [1,-1])s+=path([O,[135+.19*x,110+a*.19*y],P],a===1?gold:ink,3)}
   return [s+dot(P,gold,4)+label(371,76,'内半径 100 mm')+label(371,119,'外半径 500 mm')+label(371,164,'不计关节限位',muted),'半径 '+d+' mm，余弦值 '+fmt(c)+'，'+(q===null?'几何不可达。':d===100||d===500?'两支合并，处于奇异边界。':'肘角 ±'+fmt(q/rad)+'°。')]
 }},
 siWheel:{title:'左轮固定 2 rad/s · 谁在外圈？',param:['右轮角速度',-6,8,6,.5,' rad/s'],display:w=>{
   const v=.025*(w+2),a=.125*(w-2)
   return [line([115,105],[325,105],pale,10)+rect(99,70,32,70,ink)+rect(309,70,32,70,ink)+line([115,105],[115,85],sea,10)+line([325,105],[325,105-10*w],gold,10)+label(115,180,'左轮 0.1 m/s',sea)+label(345,180,'右轮 '+fmt(w*.05)+' m/s',gold)+label(180,26,'前进方向向上'),'中点 '+fmt(v)+' m/s，角速度 '+fmt(a)+' rad/s。'+(a===0?'直行。':v===0?'原地转向。':'有符号半径 '+fmt(v/a)+' m。')]
 }},
 siBatch:{title:'批量变化如何抵消准备时间',param:['每批件数',1,180,30,1,' 件'],display:n=>{
   const A=120+4*n,B=30+5*n,P=(q,t)=>[45+q*2.35,178-.16*t]
   return [line(P(0,120),P(180,840),sea,3)+line(P(0,30),P(180,930),gold,3)+dot(P(n,A))+dot(P(n,B),gold)+label(128,40,'甲 '+A+' s',sea)+label(128,72,'乙 '+B+' s',gold)+label(260,208,'每批 1 至 180 件 · 纵轴为总用时'),'批量 '+n+'，甲比乙'+(A===B?'用时相同。':A>B?'多用 '+(A-B)+' s。':'少用 '+(B-A)+' s。')]
 }},
 siAge:{title:'误差预算 · 已知运动已扣除',param:['图像年龄',0,200,100,5,' ms'],display:t=>{
   const e=1+.01*t
   return [rect(48,91,84,38,sea)+rect(132,91,56,38,ink)+rect(188,91,1.4*t,38,gold)+line([328,68],[328,148],ink,3)+label(328,47,'上限 2 mm')+label(260,187,'定位 0.6 + 跟踪 0.4 + 未知运动 (mm)'),'年龄 '+t+' ms，误差上界 '+fmt(e)+' mm。'+(e>2?'无法保证达标。':'仍满足误差预算。')]
 }},
 siCompare:{title:'同样落后 6 mm · 切换三组记录',param:['记录编号',1,3,1,1,''],display:i=>{
   const r=[[300,300,300],[306,300,300],[306,306,300]][i-1]
   return [r.map((x,j)=>panel(13+j*167,46,159,54,['估计','参考','实际'][j]+' '+x+' mm',x===300?gold:sea)).join('')+label(260,158,'真实目标 306 mm，夹爪落后 6 mm'),'记录 '+i+'，跟踪差 '+(r[2]-r[1])+' mm，参考与估计差 '+(r[1]-r[0])+' mm，估计差 '+(r[0]-306)+' mm。']
 }},
 siLoad:{title:'竖直平面单杆 · 起动与静止力矩',param:['杆角',0,180,60,1,'°'],display:t=>{
   const p=[260+130*cos(t*rad),151-130*sin(t*rad)],m=7.848*cos(t*rad)
   return [line([260,151],p,sea,7)+dot([260,151],ink)+line(p,[p[0],p[1]+44],gold,5)+dot(p,gold,8)+label(260,211,'线段向下表示重力方向'),'角度 '+t+'°，托举 '+fmt(m)+' N·m，正向加速 2 rad/s² 需 '+fmt(m+.64)+' N·m。差值保持 0.64 N·m。']
 }},
 siTime:{title:'同走 120 mm · 峰值占各自上限的比例',param:['总时长',.4,1,.6,.001,' s'],display:t=>{
   const v=180/t,a=720/(t*t),bar=(y,k)=>rect(28,y,205*k,28,k>1.0000001?gold:sea)
   return [bar(42,v/350)+bar(132,a/2000)+line([233,34],[233,174],ink,2)+label(175,26,'速度 '+fmt(v)+' mm/s')+label(175,115,'加速度 '+fmt(a)+' mm/s²')+label(233,203,'竖线为各自上限'),'用时 '+fmt(t)+' s，峰速 '+fmt(v)+' mm/s，峰值加速度 '+fmt(a)+' mm/s²。'+(t>=.6?'满足两项运动学限制。':'至少一项超限。')]
 }},
 siPush:{title:'增加负载后，0.6 s 还能完成吗？',param:['实际总质量',1,5,3,.1,' kg'],display:m=>{
   const f=2*m+1,T=Math.max(.6,sqrt(.72*m/5))
   return [panel(35,25,450,58,'加速端需要 '+fmt(f)+' N，最多 6 N',f>6?gold:sea)+panel(35,120,450,58,'时长下界 '+Math.ceil(1000*T-1e-8)+' ms'),'质量 '+fmt(m)+' kg，推力允许正向加速度 '+fmt(5/m)+' m/s²。仅合并速度、加速度与正向推力限制，毫秒向上取整。']
 }},
 siPlane:{title:'同样的 32 px 像移 · 能判断移动距离吗？',param:['平面距离',250,1250,500,10,' mm'],display:d=>{
   const x=.04*d
   return [line([100,44],[100,174],ink,2)+line([100,44],[100+d*.28,174])+line([100,174],[100+d*.28,174],gold,5)+label(363,52,'像移固定 32 px')+label(363,91,'平移 '+fmt(x)+' mm',gold)+label(260,209,'横向长度表示深度，示意图非等比'),'距离 '+d+' mm，平移 '+fmt(x)+' mm，二者之比为 0.04。相同相机内参，正视平面且只沿 x 移动。']
 }},
 crRadius:{title:'伸直手臂后，同一力矩能加速多快？',param:['负载半径',.2,.5,.25,.01,' m'],display:r=>{
   const I=2*r*r
   return [line([40,75],[40+800*r,75],sea,10)+dot([40,75],ink,9)+dot([40+800*r,75],gold,18,'#ffce99')+panel(60,125,400,51,'2 kg 负载惯量 '+fmt(I)+' kg·m²'),'半径 '+fmt(r)+' m，1 N·m 产生 '+fmt(1/I)+' rad/s²。仅计算工件。']
 }},
 crSpring:{title:'立方弹簧 · 少补的力随位移改变',param:['压缩坐标',-.2,.2,.1,.005,' m'],display:x=>{
   const p=(u,c)=>[260+1100*u,110-12*c*u**3],curve=(c,k)=>path(Array.from({length:81},(_,i)=>p(i/200-.2,c)),k)+dot(p(x,c),k)
   return [line([35,110],[485,110],pale,1)+line([260,10],[260,210],pale,1)+curve(1000,sea)+curve(800,gold)+label(116,30,'真实系数 1000',sea)+label(400,198,'估计 800',gold),'位置 '+fmt(x)+' m，加速度偏差 '+fmt(-100*x**3)+' m/s²。负半轴与正半轴偏差反号。']
 }},
 crPair:{title:'肩力矩固定为 4 N·m，改变肘力矩',param:['肘力矩',-1,3,1,.1,' N·m'],display:t=>{
   const a=(4-.5*t)/1.75,b=(2*t-2)/1.75
   return [panel(38,38,444,51,'肩轴加速度 '+fmt(a)+' rad/s²')+panel(38,124,444,51,'肘轴加速度 '+fmt(b)+' rad/s²',gold),'肘力矩 '+fmt(t)+' N·m，肘加速度 '+fmt(b)+' rad/s²。'+(t===1?'耦合恰好抵消。':'非零肘加速度改变了相对角。')]
 }},
 crLag:{title:'偏置变化率有界时的滞后代价',param:['数据年龄',0,25,10,1,' ms'],display:t=>{
   return [line([45,80],[465,80],pale,8)+line([45,80],[45+16.8*t,80],gold,8)+dot([45+16.8*t,80],gold)+label(260,145,'变化率上界 40 N·m/s'),'延迟 '+t+' ms，偏差上界 '+fmt(t*.04)+' N·m。只包括偏置项。']
 }},
 crIdentify:{title:'两次托举相差多远才能分清质量？',param:['第二力臂',.05,.2,.1,.005,' m'],display:r=>{
   const delta=9.81*(.2-r)
   return [panel(27,32,466,54,'第一次 4.424 N·m')+panel(27,120,466,54,'第二次 '+fmt(.5+19.62*r)+' N·m',gold),'力臂 '+fmt(r)+' m，'+(abs(delta)<1e-8?'两行相同，无法分辨质量与偏置。':'两读数之差若偏 0.01 N·m，估计质量偏差大小为 '+fmt(.01/delta)+' kg。')]
 }},
 crSurface:{title:'提前或推迟接触 · 压力不能为负',param:['表面位置偏差',-.5,1,0,.05,' mm'],display:d=>{
   const F=20*Math.max(0,.5-d),y=100+60*d
   return [rect(45,y,430,202-y)+rect(185,15,150,115,'#e3bd84')+line([45,y],[475,y],sea,3)+label(260,60,'工具')+label(260,190,'弹性表面',sea),'偏差 '+fmt(d)+' mm，压力 '+fmt(F)+' N。'+(d>.5?'存在间隙。':'图中重叠量代表压缩。')]
 }},
 crFit:{title:'销轴允许的偏心 · 放大观察孔中心',param:['纵向偏移',0,.06,.04,.001,' mm'],display:y=>{
   const d=hypot(.04,y),p=[220,126-y*1500]
   return [dot([160,126],sea,75,'#e8f5ef')+line([160,126],p,ink,2)+dot(p,d>.05000001?gold:sea)+label(373,87,'横向 0.04 mm')+label(373,132,'径向限值 0.05 mm',sea),'纵向 '+fmt(y)+' mm，轴距 '+d.toFixed(4)+' mm，'+(abs(d-.05)<1e-9?'相切。':d<.05?'有余量。':'发生干涉。')]
 }},
 crSlope:{title:'沿斜面走 · 将切向速度投到基座',param:['斜面角',0,90,30,1,'°'],display:t=>{
   const u=cos(t*rad),v=sin(t*rad),P=[150+150*u,180-150*v]
   return [line([150,180],[P[0],180],pale,3)+line([P[0],180],P,pale,3)+line([150,180],P)+dot(P)+line([150,180],[150-88*v,180-88*u],gold)+label(390,80,'切向速度',sea)+label(390,126,'法线方向',gold),'斜面 '+t+'°，基座速度 ('+fmt(20*u)+', '+fmt(20*v)+') mm/s。法向分量始终为零。']
 }},
 crForceLoop:{title:'换一种材料 · 恒力下的压缩和阻尼比',param:['接触刚度',500,4000,1000,50,' N/m'],display:k=>{
   const w=sqrt(4*k)
   return [panel(25,33,470,53,'压缩 '+fmt(10000/k)+' mm')+panel(25,119,470,53,'自然频率 '+fmt(w)+' rad/s',gold),'刚度 '+k+' N/m，阻尼比 '+fmt(40/w)+'。取 1 kg，力反馈增益 3，阻尼 80 N·s/m。']
 }},
 crSelect:{title:'切换法向，保留另外两个位置通道',param:['法向编号',1,3,2,1,''],display:n=>{
   const f=[3,9,-2];f[n-1]=[1,6,4][n-1]
   return [f.map((v,i)=>panel(25+160*i,53,150,60,'xyz'[i]+'  '+v+' N',i===n-1?gold:sea)).join('')+label(260,168,'橙色取力通道，绿色取位置通道'),'法向 '+'xyz'[n-1]+'，合力 ('+f.join(', ')+') N。开关定义与例 11.2 一致。']
 }},
 crCycle:{title:'两件工件 · 哪个阶段决定下一次抓取？',param:['识别用时',1,10,3,.5,' s'],display:v=>{
   const b=v+2,t=Math.max(v,6),x=s=>40+s*15
   return [label(115,32,'输送与识别',sea)+label(260,32,'抓取',ink)+label(390,32,'后续装配',gold)+rect(40,57,15*v,29,sea)+rect(x(v),57,30,29,ink)+rect(x(b),57,90,29,gold)+rect(x(b),118,15*v,29,sea)+rect(x(b+t),118,30,29,ink)+rect(x(b+t+2),118,90,29,gold)+label(260,193,'首件与次件共用时间轴'),'首件 '+fmt(b+6)+' s，稳定周期 '+fmt(t+2)+' s，第三件在 '+fmt(b+6+2*(t+2))+' s 完成。']
 }},
 crApproach:{title:'局部 z 轴相对竖直方向倾转',param:['倾角',0,90,90,1,'°'],display:t=>{
   const u=sin(t*rad),v=cos(t*rad),P=[133+142*u,183-142*v]
   return [line([133,183],[133,41],gold,4)+line([133,183],P)+dot(P)+label(390,80,'孔的局部 z',sea)+label(390,127,'基座 z',gold),'倾角 '+t+'°，正确接近点 ('+fmt(400+30*u)+', 100, '+fmt(50+30*v)+') mm，误用基座轴相差 '+fmt(60*sin(t*rad/2))+' mm。']
 }},
 crEntry:{title:'进入点变化会改变三次插值峰速',param:['起点距离',10,100,80,1,' mm'],display:d=>{
   return [line([35,180],[485,180],pale,2)+line([35,120],[485,120],gold,2,'6 5')+path(Array.from({length:61},(_,i)=>[35+7.5*i,180-6*d*(i/60)*(1-i/60)]))+label(260,209,'橙线 60 mm/s，当前用时 1 s'),'距离 '+d+' mm，峰速 '+fmt(1.5*d)+' mm/s，限速下最短三次插值时长 '+fmt(d/40)+' s。']
 }},
 crCost:{title:'多少停线损失值得把准备工作前移？',param:['每小时停线损失',0,400,125,5,''],display:c=>{
   const a=600+6*c,b=1100+2*c
   return [label(265,38,'现场方案 '+a,sea)+rect(30,51,a*.15,32,sea)+label(265,128,'离线方案 '+b,gold)+rect(30,140,b*.15,32,gold),'损失 '+c+' / 小时，现场成本减离线成本为 '+(a-b)+'。'+(a===b?'两种方案持平。':a>b?'离线成本较低。':'现场成本较低。')]
 }},
 crWrist:{title:'姿态只决定两轴角度之和',param:['第四轴角度',60,90,70,1,'°'],display:q=>{
   const v=100-q
   return [panel(22,28,230,55,'第四轴 '+q+'°')+panel(265,28,230,55,'第六轴 '+v+'°',v>25?gold:sea)+label(260,151,'平方改变量之和 '+((q-70)**2+(v-10)**2)+' deg²'),'第四轴 '+q+'°，第六轴 '+v+'°，'+(v>25?'超过 25°。':'符合示例上界。')]
 }},
 crWait:{title:'成功概率低时，等待次数会急剧增长',param:['每次成功率',.1,10,8.19,.01,' %'],display:p=>{
   const P=x=>[42+44*x,188-50*Math.log10(10/x)]
   return [line([42,188],[482,188],pale,2)+path(Array.from({length:100},(_,i)=>P((i+1)/10)))+dot(P(p),gold)+label(320,45,'平均 '+fmt(100/p)+' 次',gold)+label(260,214,'概率从 0.1% 到 10%，纵轴取对数') ,'成功率 '+fmt(p)+'%，平均需 '+fmt(100/p)+' 次。仅适用于独立且同分布的尝试。']
 }},
 crLayout:{title:'预留 2 mm 的条件下，哪些布局仍可选？',param:['相对误差界',0,8,3,.5,' mm'],display:e=>{
   const d=[4,6,9],j=d.findIndex(x=>x-e>=2)
   return [d.map((x,i)=>panel(18+166*i,55,151,53,'甲乙丙'[i]+'  '+(x-e)+' mm',x-e>=2?sea:gold)).join('')+label(260,166,'各布局剩余间隙下界'),'误差界 '+e+' mm，'+(j<0?'没有通过的布局。':'可行方案中最快为'+'甲乙丙'[j]+'。')]
 }},
 crHalf:{title:'伸直到折叠 · 两杆长度分别为 3 和 4',param:['相对肘角',0,180,90,1,'°'],display:a=>{
   const p=[190+80*cos(a*rad),140-80*sin(a*rad)]
   return [line([130,140],p,gold,3,'6 6')+line([130,140],[190,140],sea,7)+line([190,140],p,ink,6)+dot(p)+label(380,85,'肘角 '+a+'°')+label(380,132,'内角 '+(180-a)+'°',gold),'肘角 '+a+'°，端点距离 '+fmt(sqrt(25+24*cos(a*rad)))+'。'+(a===180?'半角正切无有限值。':'半角正切 '+fmt(Math.tan(a*rad/2))+'。')]
 }},
 crTurn:{title:'XYZ · 绕 x 转 90° 后再绕 y 转，末角为零',param:['第二角',0,90,90,1,'°'],display:b=>{
   const c=fmt(cos(b*rad)),s=fmt(sin(b*rad))
   return [panel(30,34,460,55,'固定轴  ('+c+', 0, '+(-s)+')')+panel(30,124,460,55,'随动轴  ('+c+', '+s+', 0)',gold),'第二角 '+b+'°，正 x 的两个像夹角为 '+fmt(Math.acos(cos(b*rad)**2)/rad)+'°。']
 }},
 crAtan:{title:'给定正弦，沿水平线寻找单位圆上的两支',param:['正弦值',-1,1,.5,.01,''],display:a=>{
   const c=sqrt(Math.max(0,1-a*a)),P=x=>[150+90*x,110-90*a]
   return [dot([150,110],pale,90)+line([45,110],[255,110],ink,1)+line([150,11],[150,209],ink,1)+line(P(-1.1),P(1.1),gold,2)+dot(P(c))+dot(P(-c),gold)+label(384,84,'纵坐标 '+fmt(a))+label(384,135,'横坐标 ±'+fmt(c)),'正弦 '+fmt(a)+'，'+(c===0?'两支合并为 '+(90*a)+'°。':'两支为 '+fmt(atan2(a,c)/rad)+'° 与 '+fmt(atan2(a,-c)/rad)+'°。')]
 }},
 crArc:{title:'同一进度 · 关节插值与工具直线',param:['进度',0,1,.5,.01,''],display:s=>{
   const P=t=>[120+165*cos(PI*t/2),192-165*sin(PI*t/2)],p=P(s),q=[285-165*s,192-165*s]
   return [line(P(0),P(1),gold)+path(Array.from({length:51},(_,i)=>P(i/50)))+line(p,q,ink,2)+dot(q,gold)+dot(p)+panel(310,46,190,50,'关节插值',sea)+panel(310,121,190,50,'工具直线',gold),'进度 '+fmt(s)+'，两点间距 '+fmt(hypot(p[0]-q[0],p[1]-q[1])/.55)+' mm。两端相同，中途分开。']
 }},
 crCubic:{title:'60° 用时两秒 · 比较速度曲线',param:['时刻',0,2,1,.01,' s'],display:t=>{
   const s=t/2,V=x=>180*x*(1-x),W=x=>900*x*x*(1-x)**2,P=(f,x)=>[35+450*x,172-2.5*f(x)],curve=(f,c)=>path(Array.from({length:81},(_,i)=>P(f,i/80)),c)+dot(P(f,s),c)
   return [line([35,172],[485,172],ink,2)+line([35+t*225,25],[35+t*225,175],pale,2)+curve(V,sea)+curve(W,gold)+label(106,203,'三次速度',sea)+label(404,203,'五次速度',gold),'第 '+fmt(t)+' 秒，三次 '+fmt(V(s))+' °/s，五次 '+fmt(W(s))+' °/s。五次消除了端点加速度，却提高了峰速。']
 }},
 crHole:{title:'直线横穿两杆臂的内孔',param:['直线高度',0,150,60,1,' mm'],display:y=>{
   const x=sqrt(Math.max(0,10000-y*y)),h=130-.8*y
   return [dot([260,130],pale,80,'#fff0e1')+line([100,h],[420,h])+line([260-.8*x,h],[260+.8*x,h],gold,6)+dot([260,130],ink,3)+label(260,160,'不可达区',gold),'高度 '+y+' mm，不可达长度 '+fmt(2*x)+' mm。'+(y===100?'内切时折叠奇异。':y<100?'需要改路径。':'已绕开内孔，还需检查限位。')]
 }},
 crBound:{title:'同一个路径加速度，两组力矩限制',param:['路径加速度',-3,4,2,.1,' s⁻²'],display:a=>{
   const bar=(y,lo,hi,key)=>line([65,y],[455,y],pale,2)+line([245+lo*50,y],[245+hi*50,y],sea,10)+dot([245+50*a,y],a>=lo&&a<=hi?sea:gold)+label(260,y-25,key)
   return [bar(80,-1,3,'第二轴允许 [−1,3]')+bar(172,-1,2,'两轴同时允许 [−1,2]'),'轴一 '+fmt(2*a+4)+' N·m，轴二 '+fmt(1-a)+' N·m。'+(a>=-1&&a<=2?'此点可行。':'至少一轴越界。')]
 }},
 crPayload:{title:'四千克的组合负载 · 腕轴力矩',param:['工件重心力臂',0,300,200,5,' mm'],display:r=>{
   const m=9.81*(.05+.003*r)
   return [line([67,64],[427,64],ink,8)+dot([67,64],ink,12)+line([127,64],[127,95])+line([67+1.2*r,64],[67+1.2*r,145],gold,6)+label(127,120,'夹具 1 kg',sea)+label(67+1.2*r,175,'工件 3 kg',gold),'力臂 '+r+' mm，重力矩 '+m.toFixed(4)+' N·m。'+(m>6?'超过 6 N·m。':'静态力矩未超限。')]
 }},
 crGear:{title:'减速比对理想起动加速度的影响',param:['减速比',1,30,10,1,''],display:n=>{
   const A=x=>x/(.04+.0004*x*x),P=x=>[35+15*x,182-1.2*A(x)]
   return [path(Array.from({length:121},(_,i)=>P(i/4)))+dot(P(n),gold)+label(260,211,'减速比从 0 到 30（曲线示意）')+label(380,48,'峰值在 10',gold),'输出力矩 '+n+' N·m，起动加速度 '+fmt(A(n))+' rad/s²。折算的转子惯量随减速比平方增加。']
 }},
 crFlex:{title:'同样的力矩下，哪一段变形更多？',param:['笔尖横向力',0,150,100,1,' N'],display:f=>{
   const a=.005*f,b=.05*f
   return [rect(42,60,52*a,26,sea)+rect(42+52*a,60,52*b,26,gold)+panel(15,114,225,49,'输入轴 '+fmt(a)+' mm')+panel(248,114,252,49,'齿轮 '+fmt(b)+' mm',gold),'载荷 '+f+' N，尖端偏移 '+fmt(a+b)+' mm。按小角近似分配两段柔度。']
 }},
 crTicks:{title:'计数单位和负载偏差相差几倍？',param:['每转计数',1000,10000,4000,100,''],display:n=>{
   const d=100*PI/n
   return [panel(50,32,420,53,'一格 '+d.toFixed(4)+' mm')+panel(50,119,420,53,'5.5 mm 约合 '+fmt(5.5/d)+' 格',gold),'每转 '+n+' 计数，理想半格 '+(d/2).toFixed(4)+' mm。电机编码器无法单独分辨下游弹性变形。']
 }},
 crSign:{title:'位置超前，驱动电流一定是负的吗？',param:['位置读数',95,105,102,.1,' mm'],display:x=>{
   const i=((100-x)*.5-.2)/4
   return [panel(25,46,220,56,'反馈 '+fmt(i)+' A')+panel(265,46,230,56,'前馈 +0.5 A',gold)+label(260,155,'总电流 '+fmt(i+.5)+' A'),'误差 '+fmt(100-x)+' mm，反馈电流 '+fmt(i)+' A，加上前馈后为 '+fmt(i+.5)+' A。']
 }},
 crModel:{title:'质量估计偏差怎样改变闭环？',param:['估计质量',.5,3,1.6,.1,' kg'],display:m=>{
   const r=m/2
   return [panel(30,35,460,50,'实际加速度 / 指令加速度 = '+fmt(r))+panel(30,123,460,50,'阻尼比 '+fmt(sqrt(r)),gold),'估计 '+fmt(m)+' kg，实际 2 kg。特征多项式为 s² + '+fmt(8*r)+'s + '+fmt(16*r)+'，阻尼比 '+fmt(sqrt(r))+'。']
 }},
 crOffset:{title:'用静差来平衡恒定的阻力',param:['阻力',0,1,.4,.01,' N'],display:f=>{
   const x=400-300*f
   return [line([400,32],[400,170],gold,3)+line([70,110],[455,110],ink,2)+rect(x-22,86,44,48,sea)+line([x,65],[400,65],gold,4)+label(400,196,'目标位置',gold),'恒定阻力 '+fmt(f)+' N，需要静差 '+fmt(1000*f/32)+' mm 才能用位置增益 32 N/m 补足。']
 }},
 crHold:{title:'每拍读一次位置和速度 · 初值 (0,1)',param:['归一化周期',.1,1.1,1,.01,''],display:h=>{
   let y=0,v=1;const Y=[],V=[]
   for(let i=0;i<=8;i++){Y.push(y);V.push(v);const a=-y-2*v;y+=h*v+h*h*a/2;v+=h*a}
   const k=80/Math.max(1,...Y.map(abs),...V.map(abs)),curve=(z,c)=>path(z.map((x,i)=>[40+55*i,106-k*x]),c)+z.map((x,i)=>dot([40+55*i,106-k*x],c,3)).join('')
   return [line([35,106],[485,106],pale,2)+curve(Y,sea)+curve(V,gold)+label(140,211,'位置采样',sea)+label(380,211,'速度采样',gold),'周期 '+fmt(h)+'，第八拍位置 '+fmt(Y[8])+'，速度 '+fmt(V[8])+'。连线只连接采样值，纵轴按最大值缩放。']
 }},
 crTangent:{title:'初速外推与真实圆弧 · 横向偏差随时间增长',param:['预测时间',.01,.6,.1,.01,' s'],display:t=>{
   const P=[30+218*cos(t),179-218*sin(t)],T=[248,179-218*t]
   return [line([30,179],[248,179],pale,2)+line([30,179],P)+line([248,179],T,gold,2)+
     path(Array.from({length:61},(_,i)=>[30+218*cos(i/100),179-218*sin(i/100)]),sea,2)+line(P,T,ink,1,'4 4')+dot(P)+dot(T,gold,3)+
     panel(275,54,222,42,'圆弧 · 真实运动')+panel(275,111,222,42,'切线 · 初速外推',gold),
     '水平偏差 '+fmt(300*(1-cos(t)))+' mm，上界 '+fmt(150*t*t)+' mm。小步长时两点在图上几乎重合。']
 }},
 crSpin:{title:'三个速度箭头首尾相接 · 轴心沿正 x 移动',param:['转盘角度',0,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad),o=[156,107],p=[171,107],q=[171-90*s,107-90*c],u=[q[0]+7.5*c,q[1]-7.5*s]
   return [line(o,u,pale,8)+line(o,p,ink,4)+line(p,q,sea,4)+line(q,u,gold,5)+dot(o,ink,3)+dot(u,gold,3)+
     panel(219,27,279,41,'绿色 · 随盘转动 0.6 m/s')+panel(219,83,279,41,'橙色 · 滑块外移 0.05 m/s',gold)+label(362,169,'黑色 · 底座 0.1 m/s'),
     '地面速度 ('+fmt(.1-.6*s+.05*c)+', '+fmt(.6*c+.05*s)+') m/s。改变姿态时，底座速度仍沿工作台正 x。']
 }},
 crRates:{title:'肩固定为 1 rad/s，调节相对肘速',param:['肘速',-2,2,-1,.1,' rad/s'],display:v=>{
   const x=-.2*(1+v),p=[131,104],q=[131+165*x,54.5]
   return [line([39,180],[131,180],sea,8)+line([131,180],p,gold,7)+dot([131,180])+dot(p,gold)+
     line(p,q,ink,3)+dot(q,ink,4)+line([131,180],[131,130.5],ink,3)+dot([131,130.5],ink,4)+
     panel(239,44,261,44,'末杆角速度 '+fmt(1+v)+' rad/s')+panel(239,104,261,44,'尖端横向 '+fmt(x)+' m/s',gold),
     '尖端速度 ('+fmt(x)+', 0.3) m/s。黑线表示速度，末杆不转时仍整体向上移动。']
 }},
 crSingular:{title:'沿正 x 走 10 mm/s · 两关节分别限速 2 rad/s',param:['肘角',0,90,1,1,'°'],display:b=>{
   const a=b*rad,E=[166,151],p=[166+82*cos(a),151-82*sin(a)]
   const u=b ? .01*cos(a)/(.3*sin(a)):0,v=b?-.05/sin(a)-u:0,f=b?Math.min(1,2/Math.max(abs(u),abs(v))):0
   return [line([43,151],E,sea,8)+line(E,p,gold,8)+dot([43,151],ink)+dot(E)+dot(p,gold)+
     panel(265,38,232,44,b?'肩 '+fmt(u)+' rad/s':'伸直 · x 方向丢失')+panel(265,95,232,44,b?'肘 '+fmt(v)+' rad/s':'不存在有限解',gold)+label(380,181,'按比例保留 '+fmt(100*f)+'%'),
     b?'按限速和目标缩放后 '+fmt(10*f)+' mm/s。两轴使用同一比例以保持方向。':'第一行全零，无法生成非零 x 速度。这里不对零行列式求逆。']
 }},
 crMoment:{title:'固定向右 4 N，改变向上输出力',param:['竖直力',-3,6,2,.5,' N'],display:f=>{
   const e=[157,144],p=[157,74],q=[201,74-11*f],t=.3*f-.8
   return [line([52,144],e,sea,8)+line(e,p,gold,8)+dot([52,144],ink)+dot(e)+dot(p,gold)+line(p,q,ink,3)+dot(q,ink,4)+
     label(136,187,'黑线 · 输出力')+panel(264,40,232,46,'肩 '+fmt(t)+' N·m')+panel(264,105,232,46,'肘 −0.8 N·m',gold),
     '肩力矩 '+fmt(t)+' N·m。竖直力的作用线穿过肘，改变它不会改变肘力矩。']
 }},
 crShift:{title:'沿工具移动参考点 · 同一载荷的功率',param:['离腕距离',0,100,0,5,' mm'],display:mm=>{
   const r=mm/1000,x=2+20*r,y=2-20*r
   return [rect(47,46,100*x,52,sea)+(y>0?rect(47+100*x,46,100*y,52,gold):'')+label(147,135,'平移 '+fmt(x)+' W',sea)+label(356,135,'转动 '+fmt(y)+' W',gold)+label(250,183,'两段合计 4 W'),
     '线速度 '+fmt(.2+2*r)+' m/s，力矩 '+fmt(1-10*r)+' N·m，总功率 4 W。横条的长度表示两种功率。']
 }},
 crLift:{title:'杆水平静止的一瞬间，改变加速度要求',param:['角加速度',-8,8,4,.5,' rad/s²'],display:a=>{
   const t=5.886+.18*a
   return [rect(70,83,48*t,46,sea)+line([70+48*5.886,54],[70+48*5.886,152],gold,2,'5 5')+
     label(346,36,'重力补偿 5.886 N·m',gold)+label(255,184,'驱动合计 '+fmt(t)+' N·m'),
     '惯性项 '+fmt(.18*a)+' N·m，合计 '+fmt(t)+' N·m。角加速度为负时，仍可能需要正向驱动力矩。']
 }},
 crCoriolis:{title:'从转盘伸出或缩回滑块',param:['相对速度',-.1,.1,.05,.01,' m/s'],display:v=>{
   const p=[213,106],q=[69,106-480*v]
   return [line([69,45],[69,169],pale,2)+line(p,[69,106],sea,4)+line([69,106],q,gold,5)+line(p,q,ink,2,'4 5')+dot(p,ink)+dot(q,gold)+
    panel(242,41,259,49,'向心 −1.8 m/s²')+panel(242,107,259,49,'横向 '+fmt(6*v)+' m/s²',gold),
    '横向净力 '+fmt(12*v)+' N。改变滑动方向，科里奥利项变号，向心项保持不变。']
 }},
 crInertia:{title:'把 2 kg 质点沿轻杆向外推',param:['距轴距离',0,300,300,5,' mm'],display:d=>{
   const I=2*(d/1000)**2
   return [line([49,96],[254,96],pale,7)+dot([49,96],ink,7)+dot([49+205*d/300,96],gold,12,'#ffe2be')+label(155,151,'距轴 '+d+' mm')+
     panel(274,48,226,47,'质点 '+fmt(I)+' kg·m²',gold)+panel(274,109,226,47,'均匀杆 0.06 kg·m²'),
     '质点惯量 '+Number(I.toFixed(5))+' kg·m²，约为同质量、长 300 mm 均匀杆端点惯量的 '+fmt(I/.06)+' 倍。']
 }},
 crNE:{title:'两根杆伸直 · 只给肩角加速度',param:['肩加速度',-5,5,2,.25,' rad/s²'],display:a=>{
   return [line([38,147],[170,147],sea,8)+line([170,147],[258,147],gold,8)+dot([38,147],ink)+
     [[170,.3],[258,.5]].map(([x,r])=>line([x,147],[x,147-9*(9.81+r*a)],ink,3)+dot([x,147],gold,7)+dot([x,147-9*(9.81+r*a)],ink,4)).join('')+
     label(148,192,'两质点所需支承力')+panel(291,48,210,46,'肩 '+fmt(7.848+.34*a)+' N·m')+panel(291,110,210,46,'肘 '+fmt(1.962+.1*a)+' N·m',gold),
     '肩 '+fmt(7.848+.34*a)+' N·m，肘 '+fmt(1.962+.1*a)+' N·m。调至零可单独检查静止重力矩。']
 }},
 crDynamic:{title:'肘角 90°，肩速 1 rad/s，肘加速度 3 rad/s²',param:['肘速',-3,3,2,.25,' rad/s'],display:v=>{
   const V=-.06*(2*v+v*v),t=6.006+V
   return [line([47,97],[248,97],pale,2)+rect(50,Math.min(97,97-99*V),194,99*abs(V),V<0?gold:sea)+label(147,208,'肩的速度项 '+fmt(V))+
     panel(264,46,231,44,'肩 '+fmt(t)+' N·m')+panel(264,105,231,44,'肘 0.18 N·m',gold),
     '肩力矩 '+fmt(t)+' N·m。肘速为 0 或 −2 rad/s 时，肩的速度项为零。']
 }},
 crMass:{title:'末杆方向上的路径等效质量',param:['肘角',0,90,30,5,'°'],display:b=>{
   const m=b?1+1/sin(b*rad)**2:0
   const pts=Array.from({length:86},(_,j)=>[47+2.3*(j+5),185-31*Math.log(1+1/sin((j+5)*rad)**2)])
   return [line([47,18],[47,185],pale,2)+line([47,185],[255,185],pale,2)+path(pts)+(b?dot([47+2.3*b,185-31*Math.log(m)],gold):'')+
     label(153,209,'肘角 0° 到 90°')+panel(266,44,232,48,b?'沿杆 '+fmt(m)+' kg':'奇异 · 逆式失效',gold)+panel(266,109,232,48,'垂直方向 1 kg'),
     b?'沿杆等效质量 '+fmt(m)+' kg。纵轴采用对数刻度，曲线从 5° 开始。':'恰好伸直，沿杆速度无法实现。避免用有限数值替代奇异位结果。']
 }},
 crDrag:{title:'同一姿态下的正向与反向驱动',param:['速率大小',.1,4,1,.1,' rad/s'],display:v=>{
   const f=.2+.2*v
   return [rect(66,45,(3+f)*91,35,sea)+rect(66,113,(3-f)*91,35,gold)+line([339,25],[339,170],ink,2,'4 4')+label(39,68,'正')+label(39,137,'反')+label(251,198,'虚线 · 共同项 3 N·m'),
     '正向 '+fmt(3+f)+' N·m，反向 '+fmt(3-f)+' N·m，半差 '+fmt(f)+' N·m。此处仅讨论滑动区。']
 }},
 crStep:{title:'从静止起步 · 同一步内的两种更新结果',param:['步长',1,15,10,1,' ms'],display:t=>{
   const x=2*(t/1000)**2
   return [path(Array.from({length:16},(_,k)=>[32+14*k,185-.64*k*k]),gold)+path(Array.from({length:16},(_,k)=>[32+14*k,185-.64*k*k/3]))+
     dot([32+14*t,185-.64*t*t/3])+dot([32+14*t,185-.64*t*t],gold)+label(136,208,'步长 / ms')+
     panel(266,51,237,42,'旧速度 '+fmt(1000*x)+' mrad')+panel(266,107,237,42,'误用新值 '+fmt(3000*x)+' mrad',gold),
     '一步位移 '+Number(x.toFixed(7))+' rad。保持公式中的半个加速度项却改用新速度，会多算 '+Number((2*x).toFixed(7))+' rad。']
 }},
 crReach:{title:'固定目标高度 530 mm，转动工具方向',param:['工具朝向',-90,90,90,5,'°'],display:a=>{
   const x=-50*cos(a*rad),y=530-50*sin(a*rad),r=hypot(x,y),w=[192+x*.95,95+(530-y)*.95]
   return [line([30,123.5],[284,123.5],pale,1,'4 4')+path(Array.from({length:101},(_,i)=>{const x=3*i-180;return [192+.95*x,95+.95*(530-sqrt(500**2-x*x))]}),sea,3)+
     line(w,[192,95],gold,6)+dot(w,ink)+dot([192,95],gold)+label(148,196,'绿色弧线为 500 mm 外沿')+
     panel(299,50,202,46,'腕距 '+fmt(r)+' mm')+panel(299,108,202,46,r<=500?'腕距合格':'超出臂展',r<=500?sea:gold),
     '腕心 ('+fmt(x)+', '+fmt(y)+') mm。固定销尖，腕绕尖端移动。只核对前两杆的几何范围。']
 }},
 crAnnulus:{title:'两杆长 300 与 200 mm，腕点经过内孔',param:['腕距',0,560,100,10,' mm'],display:r=>{
   const n=r<100||r>500?0:r===100||r===500?1:2
   return ['<circle cx="131" cy="108" r="97" fill="#e2f1ea" stroke="#00695f"/><circle cx="131" cy="108" r="19.4" fill="white" stroke="#00695f"/>'+
     line([131,108],[131+r*.194,108],gold,3)+dot([131,108],ink,3)+dot([131+r*.194,108],gold,5)+
     panel(256,46,245,49,'腕距 '+r+' mm')+panel(256,109,245,49,n+' 支位置解',n?sea:gold),
     '可达半径 100 至 500 mm。'+(n===1?'两肘形在边界合并。':n?'有两种肘形，仍须检查角度行程。':'落在可达圆环之外。')]
 }},
 crBranch:{title:'同一个孔，两种肘形',param:['肘角符号分支',0,1,0,1,''],display:b=>{
   const O=[46,187],W=[199,85],P=[199,59.5],E=b?[46+.51*1500/13,187-.51*3600/13]:[199,187]
   return [line(O,E,sea,8)+line(E,W,gold,8)+line(W,P,ink,5)+dot(O,ink)+dot(E)+dot(W,gold)+dot(P,ink,4)+
     panel(258,34,242,42,'肘角 '+(b?-90:90)+'°')+panel(258,89,242,42,'腕角 '+(b?112.62:0)+'°')+label(380,172,b?'超出腕限 ±100°':'满足腕限 ±100°',b?gold:sea),
     '肩角 '+(b?67.38:0)+'°，肘点 '+(b?'(115.385, 276.923)':'(300, 0)')+' mm。两支都让尖端落到 (300, 250) mm。']
 }},
 crSphere:{title:'80 mm 工具 · 尖端不动，腕心如何改变？',param:['从正 z 朝正 x 倾斜',0,180,90,5,'°'],display:a=>{
   const x=400-80*sin(a*rad),z=300-80*cos(a*rad),w=[196+x-400,110-z+300]
   return [path(Array.from({length:91},(_,i)=>[196-80*sin(i*2*rad),110+80*cos(i*2*rad)]),pale,2)+line(w,[196,110],gold,6)+dot(w)+dot([196,110],ink)+label(225,115,'尖端')+
     panel(270,48,228,46,'腕 x = '+fmt(x)+' mm')+panel(270,110,228,46,'腕 z = '+fmt(z)+' mm'),
     '腕心 ('+fmt(x)+', 100, '+fmt(z)+') mm。图示 x-z 平面，绿色圆点表示腕心。']
 }},
 crResidual:{title:'腕心一直正确，观察尖端残差',param:['第三关节角',-90,90,-90,5,'°'],display:a=>{
   const x=-50*sin(a*rad),y=50*cos(a*rad),p=[134+1.75*x,152-1.75*y]
   return [line([134,152],[134,64.5],pale,5)+line([134,64.5],p,ink,2,'3 4')+line([134,152],p,gold,6)+dot([134,152],ink)+dot([134,64.5],sea,9)+dot(p,gold,4)+label(134,189,'腕心 (300, 200)')+
    panel(264,43,237,45,'位置差 '+fmt(hypot(x,y-50))+' mm',gold)+panel(264,102,237,45,'方向差 '+abs(a)+'°'),
    '尖端 ('+fmt(300+x)+', '+fmt(200+y)+') mm。绿色圆圈是目标，虚线标出位置误差。']
 }},
 crTeach:{title:'回放旧点与计算新点 · 改变实际零偏',param:['实际零偏',0,4,2,.1,' mm'],display:b=>{
   const x=z=>183+69*z
   return [label(50,60,'旧点')+label(50,151,'新点')+line([83,55],[478,55],pale,2)+line([83,146],[478,146],pale,2)+line([183,20],[183,178],ink,2,'3 4')+
    dot([x(b-2),55],sea,7)+dot([x(b),146],gold,7)+label(260,206,'虚线代表各自目标，向右为正偏差'),
    '回放偏差 '+fmt(b-2)+' mm，计算点偏差 '+b+' mm。示教时的零偏为 2 mm，计算点按零偏为零生成。']
 }},
 crWrap:{title:'是否允许跨过正 180°？',param:['对称行程半宽',180,270,180,1,'°'],display:h=>{
   const x=q=>254+.82*q,ok=h>=181
   return [rect(x(-h),84,x(h)-x(-h),36)+line([x(179),102],[x(-179),102],gold,4)+dot([x(-179),102],gold)+dot([x(179),102],ink)+
    label(x(-179),67,'−179°')+label(x(179),67,'179°')+panel(100,148,310,45,ok?'允许走到 181°':'181° 超限',ok?sea:gold),
    '最短合法角差 '+(ok?2:-358)+'°，仅按 60°/s 限速需至少 '+fmt((ok?2:358)/60)+' s。橙线标出长路。']
 }},
 // Craig chapters 1–3. The coordinates shown on the right are in physical units.
 crBias:{title:'平移标定值，观察三个样本的间隔',param:['补偿',-10,0,-5,1,' mm'],display:b=>{
   const x=e=>202+22*e, es=[4+b,5+b,6+b]
   return [rect(x(-2),34,88,120)+line([x(0),25],[x(0),164],sea,2,'4 4')+
     es.map((e,i)=>line([x(0),56+37*i],[x(e),56+37*i],pale)+dot([x(e),56+37*i],abs(e)>2?gold:sea)).join('')+
     [-6,-4,-2,0,2,4,6].map(e=>label(x(e),187,e)).join('')+label(202,211,'相对目标 / mm')+
     panel(365,42,135,48,'均值 '+(5+b))+panel(365,106,135,48,'极差 2',gold),
     '偏差 '+es.join('、')+' mm。±2 mm 内有 '+es.filter(e=>abs(e)<=2).length+' 件。平移中心不会缩小散布。']
 }},
 crYield:{title:'按排班小时比较两座工位',param:['新工位运行占比',40,100,65,1,'%'],display:p=>{
   const y=p*5.88
   return [label(30,28,'合格件 / 小时',ink,16,'start')+label(54,80,'原工位')+label(54,144,'新工位')+
     rect(100,53,.55*388.8,39,sea)+rect(100,117,.55*y,39,gold)+line([314,39],[314,168],muted,1,'3 3')+
     label(351,79,388.8)+label(141+.55*y,143,fmt(y))+label(259,198,'虚线为原工位产量'),
     '新工位 '+fmt(y)+' 件/小时，相差 '+fmt(y-388.8)+' 件/小时。运行占比至少约 66.12% 才能持平。']
 }},
 crForce:{title:'移动 100 mm，峰值水平力能否压在 3 N 内？',param:['用时',.4,1.2,.5,.05,' s'],display:t=>{
   const F=1.2/t**2,y=f=>109-11*f
   return [line([32,109],[306,109],pale,2)+[3,-3].map(f=>line([32,y(f)],[306,y(f)],gold,2,'4 4')+label(18,y(f)+5,f,gold,14)).join('')+
     line([32,y(F)],[306,y(-F)])+dot([32,y(F)])+dot([306,y(-F)])+label(170,211,'时间从 0 到 '+t+' s')+
     panel(324,47,182,45,'峰力 '+fmt(F)+' N',F>3?gold:sea)+panel(324,104,182,45,F>3?'超出限制':'满足力限',F>3?gold:sea),
     '峰速 '+fmt(.15/t)+' m/s。线段给出驱动力，虚线是正负 3 N 限制。端点处还需考虑与静止段的连接。']
 }},
 crMap:{title:'固定 B 中的 (40, 20)，转动测量系',param:['测量系转角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad),O=[140,108],pt=(x,y)=>[140+1.7*(x*c-y*s),108-1.7*(x*s+y*c)],P=pt(40,20)
   return [line([22,108],[258,108],pale,2)+line([140,10],[140,206],pale,2)+line(O,pt(55,0),sea)+line(O,pt(0,55),gold)+line(pt(40,0),P,gold,2,'3 3')+dot(O,ink)+dot(P,ink,6,'white')+
     panel(283,29,215,40,'绿色 · B 的 x 轴')+panel(283,81,215,40,'橙色 · B 的 y 轴',gold)+label(391,164,'基准原点 (300, 100)'),
     '孔在工作台为 ('+fmt(300+40*c-20*s)+', '+fmt(100+40*s+20*c)+') mm。空心端点是孔，灰线为固定轴方向。']
 }},
 crOrder:{title:'同一笔尖，交换旋转和平移的次序',param:['旋转角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad),o=[137,110],p=[137+88*c,110-88*s],q=[203+22*c,110-22*s]
   return [line([30,110],[247,110],pale,2)+line([137,10],[137,210],pale,2)+line(o,p)+line(o,q,gold)+dot(p)+dot(q,gold,4)+
     panel(264,37,239,49,'先移 ('+fmt(40*c)+', '+fmt(40*s)+')')+panel(264,106,239,49,'先转 ('+fmt(30+10*c)+', '+fmt(10*s)+')',gold),
     '两终点相距 '+fmt(60*abs(sin(a*rad/2)))+' mm。图中从原点引线指向终点，平移固定向右 30 mm。']
 }},
 crTool:{title:'固定孔位，反求腕原点',param:['工具长度',10,80,50,5,' mm'],display:l=>{
   const w=34+1.9*l
   return [line([52,34],[241,34],ink,3)+line([147,w],[147,34],gold,8)+dot([147,34],gold)+dot([147,w],sea,9)+label(97,25,'孔心')+label(196,w+6,'腕')+
     panel(267,48,218,48,'腕 y = '+(140-l)+' mm')+panel(267,112,218,48,'孔 y = 140 mm',gold),
     '腕位置 (280, '+(140-l)+') mm。工具沿工作台正 y 伸出。每增加 1 mm，腕原点都要退 1 mm。']
 }},
 crPitch:{title:'第一根轴投影变短时，方位角越来越难读',param:['俯仰角',-90,90,75,1,'°'],display:a=>{
   const h=cos(a*rad),p=[74+179*h,110+91*sin(a*rad)]
   return [line([74,12],[74,208],pale,2)+line([74,110],[260,110],pale,2)+line([p[0],110],p,muted,2,'4 5')+line([74,110],p,sea,4)+line([74,110],[p[0],110],gold,5)+dot(p)+
     panel(284,40,212,46,'投影长度 '+fmt(h),gold)+panel(284,100,212,46,abs(a)===90?'首尾角不能分开':'可取主值'),
     '纵向表示 z，橙线是水平投影，横纵比例不同。h = '+fmt(h)+'。'+(abs(a)===90?'两个 atan2 输入都为零。':'水平分量的误差越接近奇异处越容易放大。')]
 }},
 crOps:{title:'三次稠密旋转的标量乘法次数',param:['每批点数',1,12,3,1,''],display:n=>{
   const a=27*n,b=54+9*n
   return [label(68,70,'逐点旋转')+label(68,139,'预先合成')+rect(122,43,a,40,sea)+rect(122,112,b,40,gold)+label(150+a,70,a)+label(150+b,139,b)+label(252,193,'同一批使用相同旋转'),
     '逐点 '+a+' 乘，合成 '+b+' 乘。'+(a===b?'两种方案持平。':(a>b?'合成':'逐点')+'少 '+abs(a-b)+' 次标量乘法。')]
 }},
 crArm:{title:'肩固定，只有笔尖绕肘画圆',param:['肘相对角',-180,180,90,5,'°'],display:a=>{
   const O=[36,108],E=[165,108],P=[165+86*cos(a*rad),108-86*sin(a*rad)]
   return ['<circle cx="165" cy="108" r="86" fill="none" stroke="#b6cdc6" stroke-dasharray="4 5"/>'+line(O,E,sea,9)+line(E,P,gold,7)+dot(O,ink)+dot(E)+dot(P,gold)+
     panel(278,41,216,48,'肘 (300, 0)')+panel(278,108,216,48,'笔尖半径 200 mm',gold),
     '笔尖 ('+fmt(300+200*cos(a*rad))+', '+fmt(200*sin(a*rad))+') mm。折回时离肩 100 mm，伸直时 500 mm。']
 }},
 crTwist:{title:'沿关节轴走 40 mm，从上一系看偏移',param:['扭角',-180,180,90,5,'°'],display:a=>{
   const y=fmt(-40*sin(a*rad)),z=fmt(40*cos(a*rad)),p=[133+2*y,113-2*z]
   return [line([26,113],[237,113],pale,2)+line([133,21],[133,208],pale,2)+label(252,118,'y')+label(133,16,'z')+line([133,113],p)+dot(p)+line(p,[p[0],113],gold,2,'4 4')+
     panel(275,40,212,48,'y = '+y+' mm',gold)+panel(275,103,212,48,'z = '+z+' mm'),
     '原点 (300, '+y+', '+z+') mm。图示 y-z 投影，正扭角将正 z 转向负 y。']
 }},
 crAbs:{title:'第二驱动角锁定为零',param:['上臂绝对角',0,90,30,5,'°'],display:a=>{
   const E=[43+145*cos(a*rad),187-145*sin(a*rad)],P=[E[0]+145*2/3,E[1]]
   return [line([43,187],[299,187],pale,2)+line([43,187],E,sea,8)+line(E,P,gold,8)+dot([43,187],ink)+dot(E)+dot(P,gold)+
     panel(317,40,186,46,'肩角 '+a+'°')+panel(317,100,186,46,'相对肘角 '+(-a)+'°',gold),
     '笔尖 ('+fmt(300*cos(a*rad)+200)+', '+fmt(300*sin(a*rad))+') mm。前臂绝对方向始终水平向右。']
 }},
 crCylinder:{title:'三条边闭合后才能读夹角',param:['缸长',80,720,500,10,' mm'],display:l=>{
   const ok=l>=100&&l<=700,u=(250000-l*l)/240000,O=[145,120],K=[145,8],P=ok?[145+84*sqrt(Math.max(0,1-u*u)),120-84*u]:null
   const a=ok?fmt(Math.acos(u)/rad):null
   return [line(O,K,sea,6)+(ok?line(O,P,sea,6)+line(P,K,gold,4)+dot(P,gold):'')+dot(O)+dot(K)+panel(280,52,221,48,ok?'夹角 '+a+'°':'无法闭合',ok?sea:gold)+panel(280,116,221,48,'缸长 '+l+' mm',gold),
     ok?'三角形内角 '+a+'°。'+(l===100||l===700?'此处是退化三角形。':'另一侧装配仍需机构图确认。'):'缸长超出 [100, 700] mm，停止反算。']
 }},
 crWhere:{title:'工位固定在正 90°，只转腕部',param:['腕角',-180,180,90,5,'°'],display:a=>{
   const x=-10+50*sin(a*rad),y=20-50*cos(a*rad),p=[153+1.36*x,135-1.36*y]
   return [line([22,135],[265,135],pale,2)+line([153,15],[153,205],pale,2)+dot([207.4,107.8],sea,11)+line([139.4,107.8],p,gold,6)+dot([139.4,107.8],ink)+dot(p,gold,4)+
     panel(279,43,220,48,'目标 (40, 20)')+panel(279,107,220,48,'腕 (−10, 20)',gold),
     '工位中笔尖 ('+fmt(x)+', '+fmt(y)+') mm，离孔 '+fmt(hypot(x-40,y-20))+' mm。绿色圆圈为目标，橙线为工具。']
 }},
 crError:{title:'用 0.2 mm 的位置预算选择角度步长',param:['步长',.01,.15,.1,.01,'°'],display:h=>{
   const b=350*h*rad
   return [rect(46,81,423*b,38,b>.2?gold:sea)+line([130.6,46],[130.6,152],ink,2,'4 3')+label(130.6,34,'预算 0.2 mm')+label(250,183,'肩和肘同时量化的保守上界'),
     '上界 '+fmt(b)+' mm。'+(b<=.2?'角度量化这一项满足预算。':'当前上界不足以保证精度。')]
 }},
 tool:{title:'销轴向右 · 改变销长，腕心与肘点一起后移',param:['销长 L',0,60,20,1,' mm'],display:l=>{
   const O=[122,176],P=[264,34],W=[264-1.42*l,34],E=[W[0]-142,34]
   const d=hypot(l,100)
   return [line(O,[269,176],pale,1)+line(O,[122,26],pale,1)+
    path(Array.from({length:41},(_,i)=>[122-142*sin(i/55),176-142*cos(i/55)]),pale,3)+
    line(O,E,ink,3,'4 4')+line(E,W,sea,7)+line(W,P,gold,6)+dot(O,ink)+dot(E,ink)+dot(W)+dot(P,gold,4)+label(E[0],62,'肘')+
    label(W[0]-3,18,l?'腕':'腕与销尖')+(l?label(272,60,'销尖',gold):'')+label(122,202,'基座')+
    panel(308,47,188,46,'需长 '+fmt(d)+' mm',l?gold:sea)+panel(308,103,188,46,'实际 100 mm')+label(399,180,l?'无法装配':'刚好满足'),
    '虚线是所需的第一杆，浅色弧线是肘点可走的圆。'+(l?'差 '+fmt(d-100)+' mm。保持孔心和朝向不变，不能同时接上两根杆。':'肘点位于圆上。还需检查接近路径。')]
 }},
 arm:{title:'同一落点，两种肘形',display:()=>[arm(60,true)+arm(321,false)+line([255,24],[255,207],pale,1,'3 5'),'两图坐标轴平行。绿色是第一杆，橙色是第二杆。虚线只连接基座和目标点。']},
 rigid:{title:'刚体转动 · 边长保持不变',param:['板的转角',0,180,90,1,'°'],display:a=>{
   const p=[152,121],b=[152+72*cos(a*rad),121-72*sin(a*rad)],c=[152-96*sin(a*rad),121-96*cos(a*rad)]
   return [path([p,b,c,p],sea,5)+dot(p)+dot(b)+dot(c,gold)+label(168,141,'A')+label(b[0],b[1]-12,'B')+label(c[0]-17,c[1]+5,'C',gold)+panel(307,42,178,46,'AB = 60 mm')+panel(307,96,178,46,'AC = 80 mm')+panel(307,150,178,46,'BC = 100 mm',gold),'固定 A。转角为 '+a+'°，B 相对 A 的位置为 ('+fmt(60*cos(a*rad))+', '+fmt(60*sin(a*rad))+') mm。']}
 },
 chain:{title:'同一支臂，逐步加约束',param:['装配步骤',0,3,2,1,''],display:j=>{
   const a=[60,162],b=[144,73],c=j>1?b:[169,101],e=j===3?[262,73]:[c[0]+94.4,c[1]+70.8]
   return [line(a,b,sea,10)+line(c,e,gold,10)+dot(a,j?ink:sea,8)+dot(b)+dot(c,gold)+dot(e,gold)+(j?rect(35,172,50,8,muted):'')+panel(305,70,190,74,[6,4,2,1][j]+' 个自由度')+label(252,210,['两根自由杆','第一杆固定在基座铰点','增加肘部铰链','增加同步带约束'][j]),['两根杆各有两个位置坐标和一个朝向。','固定铰钉位置，保留第一杆的转动。','肘部的两点重合，消去两个平移量。','同步带使第二杆保持水平，两个角只需一个独立参数。'][j]]}},
 four:{title:'平行四边形 · 改变摆角',param:['摆角',20,160,60,1,'°'],display:a=>{
   const u=[126*cos(a*rad),-126*sin(a*rad)]
   let p=[157,179],q=[346,179],at=(x,l)=>[x[0]+l*u[0],x[1]+l*u[1]],A=at(p,1),B=at(q,1),M=at(p,.5),N=at(q,.5)
   return [line(p,q,ink,8)+path([p,A,B,q],sea,7)+line(M,N,gold,5)+[p,q,A,B].map(t=>dot(t,ink)).join('')+dot(M,gold)+dot(N,gold)+label(251,210,'固定底边 120 mm')+label(M[0]+94,M[1]-10,'120 mm',gold)+label(A[0],A[1]-14,'A')+label(B[0],B[1]-14,'B'),'摆角 '+a+'°。两侧杆均为 80 mm。橙杆两端始终位于中点，端距 '+fmt(hypot(M[0]-N[0],M[1]-N[1])/1.575)+' mm。']
 }},
 seam:{title:'相同读数，两种边界',param:['起始角',150,179,179,1,'°'],display:a=>{
   const ang=x=>[123+74*cos(x*rad),100-74*sin(x*rad)]
   return [dot([123,100],pale,74,'none')+path(Array.from({length:32},(_,i)=>ang(a+(181-a)*i/31)),gold,8)+dot(ang(a),sea,4)+dot(ang(181),gold,3)+label(123,107,'+'+(181-a)+'°',sea,22)+line([244,100],[480,100],pale,7)+line([245,100],[245+235*(180+a)/360,100],gold,6)+line([244,81],[244,119],ink,4)+line([481,81],[481,119],ink,4)+label(362,80,'−'+(179+a)+'°',gold,22)+label(248,145,'−180°')+label(473,145,'180°')+label(123,210,'整圈等价')+label(360,210,'两端有止挡'),'从 '+a+'° 到 −179°。左图走跨过接缝的短弧，右图只能沿区间反向走。']}},
 roll:{title:'交换前进和转向的次序',param:['左转角',0,180,90,1,'°'],display:a=>{
   const o=[156,165],x=[286,165],y=[156+130*cos(a*rad),165-130*sin(a*rad)]
   return [line(o,x,sea,5)+line(o,y,gold,5)+line(x,y,muted,2,'3 4')+dot(o,ink)+dot(x)+dot(y,gold)+label(150,198,'起点')+panel(317,42,177,44,'先滚动 40 mm')+panel(317,94,177,44,'先转向 '+a+'°',gold)+label(405,171,'相距 '+fmt(80*sin(a*rad/2))+' mm'),'两条路径都滚过 2 rad。绿色终点 (40, 0)，橙色终点 ('+fmt(40*cos(a*rad))+', '+fmt(40*sin(a*rad))+') mm。虚线连接两个终点。']}},
 reach:{title:'两杆各长 100 mm · 沿 x 轴选目标',param:['目标距离',0,240,140,5,' mm'],display:r=>{
   const x=125,y=113,d=.49*r,o=[x,y],p=[x+d,y],h=.49*sqrt(Math.max(0,10000-r*r/4))
   let lines=r<=200&&r>0?[1,-1].map((sg,j)=>path([o,[x+d/2,y+sg*h],p],j?gold:sea,4)).join(''):''
   return [dot(o,pale,98,'#e4f2ea')+line([12,y],[254,y],pale,1)+lines+dot(o,ink)+dot(p,gold,5)+panel(275,51,219,52,r===0?'肩角任意':r===200?'伸直 · 一支解':r>200?'超出外沿':'两种肘形')+label(384,148,'cos q₂ = '+fmt((r*r-20000)/20000)),r===0?'完全折回，不能唯一确定肩角。':r>200?'余弦超过 1，原几何方程没有实解。':'浅色圆盘为位置工作空间。肘角绝对值约 '+fmt(Math.acos((r*r-20000)/20000)/rad)+'°，未加限位和碰撞约束。']}},
 power:{title:'绕固定原点转动 · 外力 10 N',param:['偏心距离',0,400,200,10,' mm'],display:r=>{
   let x=60+r*.52
   return [line([60,154],[x,154],sea,9)+dot([60,154],ink,7)+dot([x,154],gold)+line([x,151],[x,44],gold,4)+path([[x-8,56],[x,44],[x+8,56]],gold)+label(x+24,63,'10 N',gold)+label(63,186,'转轴')+panel(310,48,185,47,fmt(.003*r)+' m/s')+panel(310,106,185,47,fmt(.01*r)+' N·m',gold),'中心速度 × 力 = 转速 × 力矩 = '+fmt(.03*r)+' W。角速度固定为 3 rad/s。']}},
 }
 function plot(xmin,xmax,ymin,ymax,series,units,marker){
   const X=x=>61+419*(x-xmin)/(xmax-xmin),Y=y=>184-150*(y-ymin)/(ymax-ymin)
   let s=''
   for(let j=0;j<=4;j++){
     let x=xmin+(xmax-xmin)*j/4,y=ymin+(ymax-ymin)*j/4
     s+=line([61,Y(y)],[480,Y(y)],pale,1)+label(52,Y(y)+5,fmt(y),muted,13,'end')+label(X(x),204,fmt(x),muted,13)
   }
   s+=label(61,21,units[1],ink,14,'start')+label(480,224,units[0],ink,15,'end')
   for(const [fn,color] of series){
     const pts=Array.from({length:241},(_,i)=>xmin+(xmax-xmin)*i/240).filter(x=>Number.isFinite(fn(x))&&fn(x)>=ymin-1e-8&&fn(x)<=ymax+1e-8).map(x=>[X(x),Y(fn(x))])
     if(pts.length)s+=path(pts,color)
   }
   if(marker!==undefined){s+=line([X(marker),34],[X(marker),184],ink,1,'4 4')
     for(const [fn,color]of series)if(fn(marker)<=ymax&&fn(marker)>=ymin)s+=dot([X(marker),Y(fn(marker))],color,4)}
   return s
 }
 data.sampling={title:'例 9.2 · 将两种相位代回去',param:['时刻',0,8,0,.05,' s'],display:t=>{
   const wave=a=>x=>2/sqrt(3)*exp(-x/2)*cos(sqrt(3)*x/2+a*rad)
   return [plot(0,8,-1,1,[[wave(150),sea],[wave(120),gold]],['时间 / s','位移 / m'],t),'绿色 150° 的位置为 '+fmt(wave(150)(t))+' m，橙色 120° 为 '+fmt(wave(120)(t))+' m。把时刻调到零，检查哪条满足初值 −1 m。']}}
 data.gear={title:'恒定力矩 · 转子与负载惯量匹配',param:['速比 n',1,60,20,1,''],display:n=>{
   const a=x=>x/(.04+.0001*x*x)
   return [plot(0,60,0,280,[[a,sea]],['减速比 n','关节加速度 / (rad/s²)'],n),'初始加速度 '+fmt(a(n))+' rad/s²。关节要达到 10 rad/s 时，电机需 '+n*10+' rad/s，'+(n>30?'超过 300 rad/s 限值。':'未超出 300 rad/s 限值。')+' 图中仅计算恒力矩理想模型。']}}
 data.hidden={title:'输出趋稳时，第二个状态如何变化？',param:['时刻',0,6,5,.1,' s'],display:t=>{
   const x=u=>1-exp(-u),y=u=>.01*exp(u)
   return [plot(0,6,0,4.4,[[x,sea],[y,gold]],['时间 / s','归一化状态'],t),'绿色输出 '+fmt(x(t))+'，橙色隐藏状态 '+fmt(y(t))+'。两条曲线的初值分别为 0 与 0.01。']}}
 data.schur={title:'对角元 4、1 · 改变耦合 b',param:['耦合项 b',-3,3,2,.1,''],display:b=>{
   const f=x=>4+2*b*x+x*x
   return [plot(-4,4,-8,24,[[f,sea],[()=>0,gold]],['第二分量 y','固定 x = 1 的二次型'], -b),'绿色曲线的最小值为 '+fmt(4-b*b)+'，在 y = '+fmt(-b)+' 处取得。橙线为零，'+(abs(b)<2?'矩阵正定。':abs(b)===2?'刚好相切，只是半正定。':'存在负方向，矩阵不定。')+' 纵轴超出部分截去。']}}
 data.cubic={title:'相同初值 · 两个方向相反的三次项',param:['无量纲时间',0,45,10,.5,''],display:t=>{
   const a=x=>.1/sqrt(1+.02*x),b=x=>.1/sqrt(1-.02*x)
   return [plot(0,48,0,.52,[[a,sea],[b,gold]],['时间 t','状态 x'],t),'初值均为 0.1。绿色负三次项给出 '+fmt(a(t))+'，橙色正三次项给出 '+fmt(b(t))+'。正号解只在 t < 50 的正向区间内有效。']}}
 data.delay={title:'过去一秒如何改变未来两秒',param:['时刻',-1,2,1,.05,' s'],display:t=>{
   const a=x=>x<0?1:x<=1?1-x:1-x+(x-1)**2/2,b=x=>x<0?1+x:x<=1?1-x*x/2:1.5-x+(x-1)**3/6
   return [plot(-1,2,-.6,1.4,[[a,sea],[b,gold]],['时间 / s','状态 x'],t),'绿色 A = '+fmt(a(t))+'，橙色 B = '+fmt(b(t))+'。'+(t<0?'这里读的是初始历史。':t<=1?'第一段解读取的是过去一秒的给定历史。':'第二段解以第一段的曲线作为延迟输入。')]}}
 // Chapter 3. Draw in the plane with +y up. All calculations use radians.
 const ray=(o,v,col=sea)=>{
   const [x,y]=o,[dx,dy]=v,r=hypot(dx,dy)
   if(r<.5)return dot(o,col,3)
   const a=x+dx,b=y+dy,f=Math.min(.48,10/r),u=f*dx,w=f*dy
   return line(o,[a,b],col,4)+path([[a-u+w*.45,b-w-u*.45],[a,b],[a-u-w*.45,b-w+u*.45]],col,3)
 }
 const plane=(x=124,y=112)=>line([x-98,y],[x+98,y],pale,1.5)+line([x,y-90],[x,y+90],pale,1.5)+label(x+107,y+6,'x',muted)+label(x,y-96,'y',muted)
 const polar=(x,y,r,t)=>[x+r*cos(t),y-r*sin(t)]
 const vector=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
 const readout=(a,b,c)=>panel(252,40,246,45,a)+panel(252,95,246,45,b,gold)+label(375,177,c,ink,16)
 data.tableSpeed={title:'俯视转台 · 读出不同半径处的速度',param:['取样点的 x 坐标',-100,250,200,5,' mm'],display:r=>{
   const x=170+1.13*r, v=.003*r
   return [line([36,132],[473,132],pale,3)+line([170,132],[396,132],sea,8)+dot([170,132],ink,7)+dot([396,132],sea,6)+
    ray([x,132],[0,-v*135],gold)+dot([x,132],gold,5)+label(170,159,'轴心')+label(396,159,'夹具')+
    label(255,218,'沿 y 的分量  '+fmt(v)+' m/s',gold,20),'标记处速度 = 3 rad/s × '+fmt(r/1000)+' m。'+(r===0?'这里是转轴，线速度为零。':r<0?'轴另一侧的切向速度指向负 y。':'橙色箭头沿正 y，长度与速度成正比。')]}
 }
 data.offset={title:'工具原点在 (200, 100) mm · 旋转本地偏移',param:['转台角度',-180,180,90,5,'°'],display:a=>{
   const t=a*rad,p=polar(124,112,76,t),x=200+40*cos(t),y=100+40*sin(t)
   return [plane()+dot([124,112],pale,76,'none')+line([124,112],[200,112],gold,3,'4 6')+
     line([124,112],p,sea,5)+dot([124,112],ink)+dot([200,112],gold)+dot(p,sea)+
     readout('针尖 '+vector(x,y),'漏转 (240, 100)','两点相距 '+fmt(80*abs(sin(t/2)))+' mm'),
     '绿色点跟随工具旋转，橙色点只加平移。转角为零时两者重合，这一姿态查不出漏乘旋转矩阵的错误。']}
 }
 data.exposure={title:'照片相同，下一帧可能不同',param:['角速度',-3,3,1,.1,' rad/s'],display:w=>{
   const t=PI/2+w*.25,p=polar(124,112,78,t)
   return [plane()+ray([124,112],[0,-78])+ray([124,112],[p[0]-124,p[1]-112],gold)+dot([124,112],ink,4)+
     readout('此刻 90°','0.25 s 后 '+fmt(t/rad)+'°','匀速转动'),
     '以相同的朝向开始。经过 0.25 秒，角度改变 '+fmt(.25*w)+' rad。'+(w<0?'顺时针转。':w===0?'朝向保持不变。':'逆时针转。')]}
 }
 data.spinAxes={title:'同时比较转箭头和转坐标轴',param:['绕 z 的正转角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   const pair=(x,d,t,color)=>plane(x,108)+ray([x,108],[76*c,-d*76*s],color)+label(x,222,t,color)
   return [pair(124,1,'箭头转 · 轴不动',sea)+pair(382,-1,'箭头不动 · 换基',gold),
    '初始箭头沿正 x。主动旋转给出 '+vector(c,s)+'。将同一支固定箭头写入转过的坐标系得到 '+vector(c,-s)+'。两图分别按各自的坐标读数绘制。']}
 }
 data.gyro={title:'同一角速度，换成工具轴读数',param:['工具安装角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   return [plane()+ray([124,112],[80,0])+ray([124,112],[60*c,-60*s],gold)+ray([124,112],[-60*s,-60*c],ink)+
    label(124+78*c,118-78*s,'Xb',gold)+label(124-78*s,118-78*c,'Yb',ink)+readout('世界 (1, 0, 0)','本地 x = '+fmt(c),'本地 y = '+fmt(-s)+' rad/s'),
    '绿色箭头是世界正 x 方向的角速度，大小 1 rad/s。把它投影到两根工具轴，得到 ('+fmt(c)+', '+fmt(-s)+', 0) rad/s，模长不变。']}
 }
 data.rotLog={title:'绕正 z 转动 · 从矩阵恢复主转角',param:['实际转角',0,360,180,1,'°'],display:a=>{
   const t=a*rad,c=cos(t),s=sin(t)
   return [plane()+dot([124,112],pale,76,'none')+ray([124,112],[76*c,-76*s])+dot([124,112],ink,4)+
    readout('迹 = '+fmt(1+2*c),'主转角 '+Math.min(a,360-a)+'°','2 sin θ = '+fmt(2*s)),
    a===180?'半圈时迹为 −1，R − Rᵀ 全零。用 R + I 的非零列恢复轴，正负两向等价。':a===360||a===0?'单位旋转。主值取零，端点无法区分没转和整圈。':a>180?'主值用负 z 轴配合较小正角。若要恢复累计圈数，还需转动记录。':'主值取正 z 轴，角度位于零和半圈之间。']}
 }
 data.shift={title:'同一个 10 mm 位移，分别左乘和右乘',param:['工具绕 z 的朝向',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   return [plane()+ray([124,112],[80,0])+ray([124,112],[80*c,-80*s],gold)+dot([124,112],ink,4)+
    readout('左乘 (10, 0)','右乘 '+vector(10*c,10*s),'世界位移 / mm'),
    '起点相同。左乘沿世界 x 轴，右乘沿工具 x 轴。两种做法的终点相距 '+fmt(20*abs(sin(a*rad/2)))+' mm。']}
 }
 data.tangent={title:'同一转台 · 速度如何随取点改变',param:['转轴角速度',-5,5,3,.1,' rad/s'],display:w=>{
   const o=[67,110],c=[214,110]
   return [line(o,c,sea,7)+ray(c,[0,-w*16],gold)+dot(o,ink)+dot(c,sea)+label(69,140,'轴心')+
     label(140,92,'0.2 m')+readout('轴心 0 m/s','夹具 '+fmt(.2*w)+' m/s','沿世界 y 的速度'),
     '取工具与世界轴平行的瞬间。空间线速度为零，工具原点沿 y 的速度为 '+fmt(.2*w)+' m/s。把角速度改为负值，观察切向速度反向。']}
 }
 data.lift={title:'转台加上升降轴 · 观察螺距',param:['沿 z 的速度',-12,12,9,1,' mm/s'],display:v=>{
   const h=v/3
   const pts=Array.from({length:145},(_,i)=>{const t=i*PI/36;return [123+89*cos(t),113+19*sin(t)-(t-2*PI)*h*2.7]})
   return [line([123,18],[123,208],pale,2,'5 4')+path(pts)+dot(pts[0],ink)+dot(pts.at(-1),gold)+
     readout('螺距 '+fmt(h)+' mm/rad','每圈 '+fmt(2*PI*h)+' mm','固定角速度 3 rad/s'),
     '示意两个整圈，轴向已放大。竖直方向累计位移 '+fmt(4*PI*h)+' mm。横向速度不改变螺距。'+(v===0?'此时是纯转动。':'')]}
 }
 data.screw={title:'绕平行于 z 的偏心轴 · 观察原点的路径',param:['转角',0,360,90,5,'°'],display:a=>{
   const t=a*rad,x=.2*(1-cos(t)),y=-.2*sin(t),p=[124-80*cos(t),112+80*sin(t)]
   return [dot([124,112],pale,80,'none')+path(Array.from({length:91},(_,i)=>[124-80*cos(t*i/90),112+80*sin(t*i/90)]))+
     line([124,112],p,gold,3)+dot([44,112],ink)+dot([124,112],gold)+dot(p)+label(124,217,'俯视 · 橙点为轴')+
     readout('x = '+fmt(x)+' m','y = '+fmt(y)+' m','z = '+fmt(.01*t*1000)+' mm'),
     '轴线经过 (0.2, 0, 0) m，螺距 0.01 m/rad。前两项是偏心转动带来的平移，z 是沿轴进给。转满一圈后只有轴向位移保留。']}
 }
 data.wrench={title:'换取矩点 · 总功率为什么没变？',param:['取矩点距转轴',0,300,100,5,' mm'],display:a=>{
   const v=.003*a,m=2-.01*a,tr=10*v,rot=3*m
   const bars=(y,title,z,col)=>label(7,y+5,title,ink,16,'start')+
    rect(Math.min(217,217+25*z),y-11,abs(25*z),22,col)+label(502,y+5,fmt(z)+' W',col,17,'end')
   return [line([132,19],[442,19],pale,2)+line([217,28],[217,155],ink,1)+
    bars(49,'平动  f · v',tr,sea)+bars(93,'转动  m · ω',rot,gold)+bars(137,'总功率',tr+rot,ink)+
    line([55,184],[455,184],pale,4)+dot([55,184],ink,5)+dot([55+400*2/3,184],sea,5)+dot([55+400*a/300,184],gold,7)+
    label(55,213,'转轴')+label(324,213,'施力点'),
    '橙圈处，沿 y 的速度为 '+fmt(v)+' m/s，z 向力矩为 '+fmt(m)+' N·m。'+(a>200?'取点越过作用线，转动贡献为负。':'两项相加始终为 6 W。')]}
 }
 data.orbit={title:'世界系增量放在哪一侧？',param:['绕世界 z 轴的转角',0,360,90,5,'°'],display:a=>{
   const t=a*rad,c=cos(t),s=sin(t),p=polar(124,112,68,t)
   return [plane()+dot([124,112],pale,68,'none')+line([124,112],p,sea,3)+
    ray([192,112],[22*c,-22*s],gold)+dot([192,112],gold)+ray(p,[22*c,-22*s])+dot(p)+
    readout('左乘 '+vector(.2*c,.2*s),'右乘 (0.2, 0)','两中心坐标 / m'),
    '初始夹具中心在世界 x 轴上。施加同样的纯转动，绿色中心绕世界原点运动，橙色中心固定。以 3 rad/s 转过该角度需 '+fmt(t/3)+' s。']}
 }
 data.halfAngle={title:'同一个旋转，三种参数读数',param:['绕 z 的转角',0,180,90,1,'°'],display:a=>{
   const t=a*rad
   return [plane()+ray([124,112],[72*cos(t),-72*sin(t)])+ray([124,112],[55*cos(t/2),-55*sin(t/2)],gold)+
    readout('θ = '+fmt(t)+' rad','cos(θ/2) = '+fmt(cos(t/2)),a===180?'半角正切无定义':'tan(θ/2) = '+fmt(Math.tan(t/2))),
    '绿箭头为转角，橙箭头为半角。四元数标量部分使用半角余弦。'+(a===180?'半圈时半角余弦为零，不能再做除法。':'参数数值不同仍可描述同一姿态。')]}
 }
 // Forward kinematics in millimetres. The returned angles are relative joint angles.
 const posePanel=(q1,q2,L=100)=>{
   const a=q1*rad,b=(q1+q2)*rad
   const elbow=[100*cos(a),100*sin(a)]
   const p=[elbow[0]+L*cos(b),elbow[1]+L*sin(b)]
   const o=[120,115],screen=v=>[o[0]+v[0]*.47,o[1]-v[1]*.47],e=screen(elbow),end=screen(p)
   const svg=line([14,115],[226,115],pale,1)+line([120,10],[120,220],pale,1)+
     dot(o,pale,94,'none')+line(o,e,sea,8)+line(e,end,gold,8)+
     dot(o,ink,7)+dot(e,ink,6)+dot(end,gold,5)+ray(end,[15*cos(b),-15*sin(b)],ink)
   return {svg,elbow,p,e,end,a,b}
 }
 data.pencil={title:'两杆各长 100 mm · 转动肩和肘，观察工具方向',param:['肩角',-150,150,30,1,'°'],second:['相对肘角',-150,150,60,1,'°'],
 presets:[['零位',0,0],['肘在右',0,90],['肘在上',90,-90],['30° 与 60°',30,60]],
 display:(q1,q2=60)=>{
   const {svg,p,elbow}=posePanel(q1,q2)
   return [svg+readout('x = '+fmt(p[0])+' mm','y = '+fmt(p[1])+' mm','工具角 '+(q1+q2)+'°'),
   '肘点 '+vector(...elbow)+' mm，工具点 '+vector(...p)+' mm。小箭头沿工具 x 轴。切换“肘在右”和“肘在上”，比较相同落点下的不同方向。']}}
 data.axesPoint={title:'只动肘 · 转轴是否放对了位置？',param:['肘关节角度',-150,150,90,1,'°'],display:q=>{
   const {svg,p,e,end}=posePanel(0,q),wrong=polar(120,115,94,q*rad)
   return [dot(e,pale,47,'none')+svg+line(end,wrong,muted,2,'4 4')+dot(wrong,ink,5)+
   readout('正确 '+vector(...p),'漏项 '+vector(200*cos(q*rad),200*sin(q*rad)),'位置 / mm'),
   '橙点绕肘转，空心深色点错误地绕肩转。偏差为 '+fmt(200*abs(sin(q*rad/2)))+' mm。关节角为零时，错误轴也能通过位置检查。']}}
 data.fkOrder={title:'同一终点 · 比较左乘和右乘的中间位姿',param:['计算步骤',0,2,1,1,''],display:i=>{
   const a=posePanel(i===2?30:0,i?60:0),b=posePanel(i?30:0,i===2?60:0)
   return ['<g transform="translate(22,-5) scale(.88)">'+a.svg+'</g><g transform="translate(277,-5) scale(.88)">'+b.svg+'</g>'+
    label(126,217,'空间轴 · '+['零位','先转肘','再转肩'][i])+label(381,217,'本体轴 · '+['零位','先转肩','再转肘'][i]),
    '左图工具点 '+vector(...a.p)+' mm，右图 '+vector(...b.p)+' mm。'+(i===1?'两边在循环的第一步处理不同关节。中间图表示部分乘积，并非指定的运动轨迹。':i===0?'两种形式从同一个 M 开始。':'最终位置和朝向必须同时吻合。')]}}
 data.toolOffset={title:'固定工具偏移 · 为什么不能停在肘关节？',param:['肘到工具的距离',0,100,100,5,' mm'],display:L=>{
   const {svg,p,e}=posePanel(30,60,L)
   return [svg+dot([e[0],e[1]-47],sea,5,'none')+readout('工具 '+vector(...p),'距目标 '+(100-L)+' mm','本例 q = (30°, 60°)'),
    '长度单位为 mm。'+(L===0?'工具停在肘点，等于省略固定连接。':L===50?'工具错误地停在前臂中点，恰好是均匀前臂质心。':L===100?'固定偏移等于前臂全长，工具原点在杆端。':'只改变末端变换，两个关节角保持不变。')]}}
 data.height={title:'UR5 两组几何 · 按顺序替换三个尺寸',param:['已替换尺寸数',0,3,3,1,''],display:i=>{
   const pieces=[.159,.25,.3],cols=[sea,gold,ink]
   let x=61,sum=0,s=''
   pieces.forEach((v,j)=>{
    const w=v*540
    s+=rect(x,62,w-2,48,j<i?cols[j]:pale)+label(x+w/2,48,['H₁','L₂','W₂'][j])+label(x+w/2,140,'+'+v,cols[j])
    if(j<i)sum+=v
    x+=w
   })
   return [s+label(254,195,'高度  '+fmt(988+sum)+' mm',ink,22),
    '在例 4.5 的构型上，当前高度差为 '+fmt(sum)+' mm。'+(i===3?'三项合计得到 988.709 mm。':'灰色项仍用整毫米模型。只替换图中尺寸，不改角度和求解顺序。')]}}
 data.fkError={title:'一个错序程序为什么能通过单轴测试？',param:['第二关节角度',-120,120,90,5,'°'],display:q=>{
   const {svg,p,end}=posePanel(90,q),t=q*rad
   const w=[100-100*cos(t)-200*sin(t),-100*sin(t)+200*cos(t)]
   const wrong=[120+.47*w[0],115-.47*w[1]]
   const radius=0.68
   return ['<g transform="translate(120,115) scale('+radius+') translate(-120,-115)">'+svg+line(end,wrong,ink,2,'5 4')+dot(wrong,ink,6)+'</g>'+
    readout('正确 '+vector(...p),'反序 '+vector(...w),'结果 / mm'),
    '肩角固定为 90°。深色空心点先绕肩，再绕零位肘轴，位置误差 '+fmt(hypot(p[0]-w[0],p[1]-w[1]))+' mm。'+(q===0?'此时只有一个非零角，看不出次序错误。':'两种程序的姿态方向相同。')]}}
 const torqueDiagram=(P,a)=>{
   const t=9.81+P+2*a/3
   const arrow=(x,y,h,c)=>h?line([x,y],[x,y+h],c,3)+path([[x-5,y+h-Math.sign(h)*7],[x,y+h],[x+5,y+h-Math.sign(h)*7]],c,3):dot([x,y],c,3)
   return [line([30,103],[252,103],ink,9)+dot([30,103],sea,11)+dot([141,103],sea,6)+dot([252,103],gold,6)+
     arrow(141,111,58,sea)+arrow(252,P<0?94:111,Math.sign(P)*Math.min(60,23+3*abs(P)),gold)+
     label(28,78,'O')+label(141,78,'质心')+label(141,191,'19.62 N',sea)+label(252,P<0?21:191,fmt(abs(P))+' N',gold)+
     label(140,219,'杆长 1 m · 质量 2 kg',muted,15)+
     label(401,26,'关节需求 / N·m',ink,17)+panel(308,40,186,36,'自重　9.81')+
     panel(308,84,186,36,'外载　'+fmt(P),gold)+panel(308,128,186,36,'惯性　'+fmt(a*2/3))+
     label(401,202,'合计　'+fmt(t),ink,21),
    '水平瞬间，驱动力矩 '+fmt(t)+' N·m，'+(abs(t)<1e-7?'无需电机出力。':t>0?'方向逆时针。':'方向顺时针。')+
    (P<0?'环境在向上托。':'环境对杆的竖直力按向下为正。')+'加速度为零时，仍要平衡自重和外载。']
 }
 data.torque={title:'水平单杆 · 哪一项让电机多出力？',param:['杆端下压力',-12,12,3,.5,' N'],second:['角加速度',-6,6,3,.5,' rad/s²'],display:torqueDiagram,
    presets:[['空手静止',0,0],['托住负载',3,0],['向上加速',3,3],['向上托 12 N',-12,0]]}
 data.torqueArm={title:'同一载荷 · 转到竖直时还需要托举吗？',param:['与水平线的夹角',0,180,60,1,'°'],display:q=>{
   const r=q*rad,x=143+112*cos(r),y=158-112*sin(r),t=12.81*cos(r)
   return [line([25,158],[261,158],pale,1)+line([143,158],[x,158],sea,4,'3 5')+line([x,y],[x,158],pale,1)+
    line([143,158],[x,y],ink,8)+dot([143,158],sea)+line([x,y],[x,y+36],gold,3)+path([[x-5,y+29],[x,y+36],[x+5,y+29]],gold)+dot([x,y],gold,5)+
    label(143,220,'橙色箭头为杆端下压力',muted,15)+
    panel(299,36,200,45,'力臂投影 '+fmt(cos(r))+' m')+panel(299,97,200,45,fmt(t)+' N·m',gold)+label(399,179,'静止 · 下压 3 N'),
    '杆重和杆端力都竖直向下，重力臂是杆端力臂的一半。'+(q===90?'两条作用线都通过关节，保持转矩为零。':q>90?'杆端移至关节左侧，保持转矩反号。':'到竖直位置之前，保持转矩为正。')]}
 }
 data.transmit={title:'把肘端的力与力矩移回肩 · 功率怎么分配？',param:['肩到肘的有向距离',-1,1,1,.05,' m'],display:d=>{
   const x=139+105*d, t=3+3*d
   return [line([139,112],[x,112],ink,8)+dot([139,112],sea,8)+dot([x,112],gold,5)+
     line([x,100],[x,55],gold,3)+path([[x-6,62],[x,55],[x+6,62]],gold)+label(x,38,'3 N',gold)+
     label(139,141,'肩')+label(139,185,'肘端力矩 3 N·m')+panel(287,26,211,44,'肩力矩 '+fmt(t)+' N·m')+
     panel(287,86,211,44,'肘线速度 '+fmt(2*d)+' m/s',gold)+panel(287,146,211,44,'两侧 '+fmt(2*t)+' W'),
     '肩角速度 2 rad/s。肩侧 '+fmt(t)+' × 2，肘侧 3 × 2 + 3 × ('+fmt(2*d)+')，两者都为 '+fmt(2*t)+' W。']}
 }
 data.recursion={title:'回传到肩和肘 · 两根杆都水平且静止',param:['末端下压力',0,10,3,.5,' N'],second:['重力比例',0,100,100,5,'%'],display:(p,w=100)=>{
   const f=19.62*w/100,elbow=.5*f+p,shoulder=elbow+f+p+.5*f
   return [line([36,92],[255,92],sea,8)+line([255,92],[474,92],gold,8)+dot([36,92])+dot([255,92])+dot([474,92],gold)+
     label(36,68,'肩')+label(255,68,'肘')+label(468,68,'末端')+label(145,114,'1 m')+label(364,114,'1 m')+
     panel(15,137,221,45,'肩 '+fmt(shoulder)+' N·m')+panel(266,137,221,45,'肘 '+fmt(elbow)+' N·m',gold)+
     label(255,213,'每杆重 '+fmt(f)+' N · 末端下压 '+fmt(p)+' N',muted),
     '肘回传 '+fmt(elbow)+' N·m 和 '+fmt(f+p)+' N。肩还要加上回传力乘 1 m 和第一杆重力矩 '+fmt(.5*f)+' N·m，合计 '+fmt(shoulder)+' N·m。']}
 }
 data.forwardTorque={title:'把力矩变回加速度 · 水平杆此刻向哪边起动？',param:['电机给出的力矩',.81,18.81,12.81,.5,' N·m'],second:['末端下压力',0,6,3,.5,' N'],presets:[['静平衡',12.81,3],['突然卸载',12.81,0],['反查 14.81',14.81,3]],display:(t,p=3)=>{
   const a=1.5*(t-9.81-p)
   return [panel(22,30,210,47,'给定 '+fmt(t)+' N·m')+panel(278,30,210,47,'平衡需 '+fmt(9.81+p)+' N·m',gold)+
     line([42,134],[468,134],pale,2)+line([255,113],[255,155],ink,2)+line([255,134],[255+9*a,134],a<0?gold:sea,10)+
     label(42,171,'顺时针',gold,16,'start')+label(468,171,'逆时针',sea,16,'end')+label(255,202,fmt(a)+' rad/s²',ink,20),
     '净转矩 '+fmt(t-9.81-p)+' N·m 除以 2/3 kg·m²，得到角加速度 '+fmt(a)+' rad/s²。只描述水平位置这一瞬间。']}
 }
 data.gearInertia={title:'提速与减速 · 转子折算到关节有多重？',param:['减速比 N',1,150,50,1,''],display:n=>{
   const J=.0002*n*n
   return [line([45,192],[470,192],ink,2)+path(Array.from({length:151},(_,i)=>[45+2.8*i,192-.0002*i*i*36]),sea)+
     line([45,156],[470,156],gold,2,'6 5')+dot([45+n*2.8,192-J*36])+label(70,145,'负载 1',gold,15,'start')+
     label(46,35,'折算惯量 / (kg·m²)',ink,16,'start')+label(46,64,fmt(J),sea,21,'start')+label(255,218,'减速比 0 至 150',muted,15),
     '转子惯量 0.0002 kg·m²，理想固定轴传动，折到关节为 '+fmt(J)+' kg·m²。'+(J<1?'尚小于':'已超过')+'图中 1 kg·m² 的负载惯量。']}
 }
 const dart=(o,p,c=gold,w=3)=>{
   const a=atan2(p[1]-o[1],p[0]-o[0]),l=Math.min(9,hypot(p[0]-o[0],p[1]-o[1])*.42)
   const wing=s=>[p[0]-l*cos(a+s),p[1]-l*sin(a+s)]
   return l<.3?dot(p,c,3):line(o,p,c,w)+path([wing(.51),p,wing(-.51)],c,w)
 }
 function velocities(b){
    const t=b*rad,x=cos(t),y=sin(t)
    const a=[-y,1+x],c=[-y,x],tr=3+2*x,d=abs(y),hi=sqrt((tr+sqrt(Math.max(0,tr*tr-4*d*d)))/2)
    return {a,c,hi,lo:d/hi,d}
 }
 const graphDisk=(xy,scale,o=[123,113],c=sea)=>path(Array.from({length:121},(_,i)=>{
   const t=2*PI*i/120,[x,y]=xy(cos(t),sin(t))
   return [o[0]+scale*x,o[1]-scale*y]
 }),c,3)
 const axes=(x,y,w,h)=>line([x-w,y],[x+w,y],pale,1.4)+line([x,y-h],[x,y+h],pale,1.4)
 data.speedSum={title:'肩肘速度相加 · 两杆各 1 m，肩角 0°，肘角 90°',param:['肩角速度',-1,1,1,.1,' rad/s'],second:['肘角速度',-1,1,0,.1,' rad/s'],presets:[['只动肩',1,0],['只动肘',0,1],['水平抵消',1,-1]],display:(a,b=0)=>{
    const p=[127,112],e=[127-47*a,112-47*a],f=[e[0]-47*b,e[1]]
    return [axes(127,112,106,92)+dart(p,e,sea)+dart(e,f,gold)+dot(f,ink,4)+label(127,221,'笔尖速度 · x 向右，y 向上',muted,15)+
     readout('肩 '+vector(-a,a),'肘 '+vector(-b,0),'合计 '+vector(-a-b,a)+' m/s'),
     '速度相加得到 '+vector(-a-b,a)+' m/s。圆点是合速度的终点。'+(a===-b?'两根杆的相对转速抵消，工具不自转。':'工具角速度为 '+fmt(a+b)+' rad/s。')]}
 }
 data.velocityPoint={title:'同一根杆 · 速度场取在哪个点？',param:['取点离肩的距离',0,2,1,.05,' m'],display:r=>{
    const p=[25+100*r,157]
    return [line([25,157],[225,157],ink,8)+dart(p,[p[0],157-60*r])+dot([25,157],sea,7)+dot(p,gold,4)+label(27,191,'肩')+
     label(226,191,'端')+readout('空间线分量 0','取点速度 '+fmt(r)+' m/s','绕肩 1 rad/s'),
     '两杆伸直，肩关节以 1 rad/s 逆时针匀转。取点向上的瞬时速度为 '+fmt(r)+' m/s。空间旋量对固定原点取值，不能直接把它的线分量当作杆端速度。']}
 }
 data.wall={title:'给墙的力变方向 · 墙的反作用也换方向',param:['推力方向（从正 x 起）',-180,180,0,5,'°'],display:q=>{
    const x=2*cos(q*rad),y=2*sin(q*rad),o=[45,177],p=[144,78]
    return [line(o,[144,177],sea,9)+line([144,177],p,sea,9)+dot(o)+dot([144,177])+dart(p,[144+29*x,78-29*y])+dot(p,gold,5)+label(46,205,'肩')+
      label(145,205,'肘')+readout('肩 '+fmt(y-x)+' N·m','肘 '+fmt(-x)+' N·m','输出力 '+vector(x,y)+' N'),
     '橙色箭头为给环境的 2 N 点力。两个关节都要承担水平力的力矩，竖直力的作用线通过肘，只对肩增加 '+fmt(y)+' N·m。忽略重力与单向接触限制。']}
 }
 data.elbowRank={title:'从弯肘走到伸直 · 单位关节速度圆映成什么？',param:['相对肘角',0,180,90,1,'°'],presets:[['伸直',0],['直角',90],['折回',180]],display:b=>{
    const {a,c,d}=velocities(b)
    return [axes(123,111,108,100)+graphDisk((u,v)=>[a[0]*u+c[0]*v,a[1]*u+c[1]*v],42,[123,111])+label(123,226,'速度平面 · m/s',muted,15)+readout('肩列 '+vector(...a),'肘列 '+vector(...c),'位置任务秩 '+(d<1e-9?1:2)),
     '肩角固定为零。两列张出的平行四边形面积为 '+fmt(d)+'。'+(d<1e-9?'两列只提供一个方向，椭圆塌为线段。':'位置任务可在一阶近似下沿任意方向微动，速度幅值仍受限。')]}
 }
 data.manip={title:'速度与力的主轴 · 肘角改变形状，肩角只旋转图形',param:['肩角',-180,200,135,5,'°'],second:['肘角',0,180,90,1,'°'],presets:[['①',-10,20],['②',60,60],['③',135,90],['④',190,160]],display:(x,b=90)=>{
    const {a,c,hi,lo,d}=velocities(b),s=sin(x*rad),h=cos(x*rad)
    const rot=(u,v)=>[h*u-s*v,s*u+h*v]
    const vel=graphDisk((u,v)=>rot(a[0]*u+c[0]*v,a[1]*u+c[1]*v),42,[123,104])
    const force=d<.14?'':graphDisk((u,v)=>rot((c[1]*u-a[1]*v)/d,(-c[0]*u+a[0]*v)/d),6,[383,104],gold)
    return [axes(123,104,110,97)+vel+axes(383,104,110,97)+(force||label(383,108,d<1e-9?'无界条带':'长轴超出画幅',gold))+
      label(123,224,'速度 / m·s⁻¹',sea)+label(383,224,'力 / N',gold),
      '两图各用固定比例，分别限制关节速度、力矩的二范数为 1。速度半轴 '+fmt(hi)+' 与 '+fmt(lo)+' m/s。'+(d<1e-9?'失秩时没有有限力椭圆。':'比值 '+fmt(hi/lo)+'，面积除以 π 为 '+fmt(d)+'，力半轴 '+fmt(1/hi)+' 与 '+fmt(1/lo)+' N。')]}
 }
 data.rollWheel={title:'轮心、接触点与固定原点 · 同一瞬间三种速度',param:['滚动时刻',0,3,1,.05,' s'],display:t=>{
    const x=49+52*t, y=112
    return [line([18,y+52],[276,y+52],ink,2)+'<circle cx="'+x+'" cy="'+y+'" r="52" fill="none" stroke="'+sea+'" stroke-width="3"/>'+
     line([x,y],[x-52*sin(t),y+52*cos(t)],pale,3)+dot([x,y])+dart([x,y],[x+51,y])+dot([x,y+52],ink,4)+
     dart([49,164],[49,164-44*t],ink)+label(49,190,'O')+label(145,219,'半径 1 m · 无滑动',muted,15)+panel(283,42,212,43,'原点 '+vector(0,t))+panel(283,98,212,43,'轮心 (1, 0)',gold)+label(390,173,'接触点 (0, 0)'),
     '各速度单位 m/s。固定原点处的速度场为 '+vector(0,t)+'。地面本身没有运动，黑箭头是轮子速度场向原点的延拓。']}
 }
 data.branches={title:'两根 1 m 杆 · 一个夹爪位置可以有几种肘形？',param:['目标 x',0,2.2,1,.05,' m'],second:['目标 y',0,2,1,.05,' m'],presets:[['两支',1,1],['相切',2,0],['折回',0,0],['超出',2.2,0]],display:(x,y=1)=>{
   const r=hypot(x,y),o=[100,154],p=[100+x*62,154-y*62],at=(x,y)=>[o[0]+x*62,o[1]-y*62]
   let svg=axes(...o,80,64)+dot(o,ink)+label(100,229,'目标 '+vector(x,y)+' m'),h='',n=''
   if(r<1e-9){
     svg+=graphDisk((x,y)=>[x,y],62,o)
     h='肩角自由';n='两杆反向折回。所有肩角都能让末端回到原点。'
   }else if(r>2+1e-10){h='不可达';n='目标超过两杆总长。把余弦裁到 1 会给出错误的伸直解。'}
   else{
     const a=atan2(y,x),b=Math.acos(Math.min(1,r/2))
     for(const sign of (b<1e-7?[1]:[-1,1])){
       const e=at(cos(a+sign*b),sin(a+sign*b)),c=sign>0?gold:sea
       svg+=line(o,e,c,5)+line(e,p,c,5)+dot(e,c)
     }
     h=b<1e-7?'一支 · 伸直':'两支 · 肘在两侧'
     n='关节角（度） '+vector((a-b)/rad,2*b/rad)+(b<1e-7?'。':' 与 '+vector((a+b)/rad,-2*b/rad)+'。位置相同，末杆朝向不同。')
   }
   return [svg+dot(p,ink,5)+readout('距肩 '+fmt(r)+' m',h,'未筛关节限位'),n]}
 }
 data.wristTarget={title:'夹爪中心固定 · 腕心如何随工具朝向移动？',param:['工具方向',-180,180,0,5,'°'],display:q=>{
   const t=q*rad,p=[125,110],w=[125-69*cos(t),110+69*sin(t)]
   return [graphDisk((x,y)=>[x,y],69,p,pale)+dart(w,p,sea,5)+dot(w,gold,7)+dot(p,ink,5)+label(125,213,'橙点为腕心')+readout('夹爪 (1, 1) m','腕 '+vector(1-.2*cos(t),1-.2*sin(t)),'工具长 0.2 m'),
     '夹爪位置不动，补偿方向随姿态旋转。腕心为 '+vector(1-.2*cos(t),1-.2*sin(t))+' m。反转 180° 时，两种腕心位置相距 0.4 m。']}
 }
 data.calibrate={title:'杆长标定 · 首次修正消掉了多少误差？',param:['第二杆长度偏差',-20,20,10,1,' mm'],display:mm=>{
    const l=1+mm/1000,a=mm/1000,dx=1000*(cos(a)-1),dy=1000*(a-sin(a)),rem=hypot(dx,dy)
    return [label(123,47,'位置误差 / mm')+rect(19,78,Math.max(.2,10*abs(mm)),27,gold)+label(22,125,'修正前 '+abs(mm),ink,16,'start')+rect(19,141,Math.max(.2,10*rem),25,sea)+label(22,193,'修正后 '+fmt(rem),ink,16,'start')+readout('杆长 '+fmt(l)+' m','肩修正 '+fmt(-a)+' rad','肘修正 '+fmt(a)+' rad'),
     '保持第一杆 1 m，目标 (1, 1) m。更新后重新计算正解，位置残差约 '+fmt(rem)+' mm。两角反向修正，第二杆仍竖直。']}
 }
 data.blindSpot={title:'一阶模型的盲点 · 伸直后向内收 1 m',param:['肩角 a，肘角 −2a',0,90,0,1,'°'],presets:[['伸直',0],['试走一步',10],['到达',60]],display:q=>{
    const a=q*rad,x=2*cos(a),o=[24,151],e=[24+98*cos(a),151-98*sin(a)],p=[24+98*x,151]
    return [line([17,151],[229,151],pale,2)+line(o,e,sea,6)+line(e,p,gold,5)+dot(e)+dot(p,gold)+dot([122,151],ink,9,'none')+
    label(122,181,'目标 x = 1 m')+readout('末端 x = '+fmt(x)+' m','斜率 '+fmt(-2*sin(a)),'残差 '+fmt(abs(1-x))+' m'),
    q===0?'残差 1 m，斜率为零。不能除以零，伪逆给出零步也不能判成功。':abs(x-1)<1e-8?'两个投影各为 0.5 m，残差为零。':'若只走一步局部牛顿更新，肩角增量为 '+fmt((x-1)/(2*sin(a))/rad)+'°。靠近伸直时应检查步长与更新后残差。']}
 }
 data.sharing={title:'只指定向右 0.1 m/s · 谁来承担转速？',param:['肩部权重',1,10,1,1,''],display:w=>{
    const a=-.1/(w+1),b=-.1-a
    return [rect(17,91,-a*2100,41,sea)+rect(17-a*2100,91,-b*2100,41,gold)+label(122,62,'横向速度贡献')+label(122,164,'肩 + 肘 = 0.1 m/s')+readout('肩 '+fmt(a)+' rad/s','肘 '+fmt(b)+' rad/s','竖向 '+fmt(a)+' m/s'),
    '直角姿态下让肩速度平方乘 '+w+'，肘保持单位权重。水平速度等于 0.1 m/s，竖直速度 '+fmt(a)+' m/s。若要求严格水平，肩速须为零。']}
 }
 function triangleScene(angle,offset=0,mirror=false){
    const t=angle*rad,at=(r,i,a=0,dx=0)=>[122+49*(r*cos(a+i*2*PI/3)+dx),114-49*r*sin(a+i*2*PI/3)]
    const base=[0,1,2,0].map(i=>at(2,i)),top=[0,1,2,0].map(i=>at(1,i,t,offset))
    let s=path(base,pale,2)+path(top,sea,4)
    if(mirror)s+=path([0,1,2,0].map(i=>at(1,i,-t)),gold,2)
    const ls=top.slice(0,3).map(([x,y],i)=>{
       s+=line(base[i],top[i],ink,2)+dot(base[i],ink,4)+dot(top[i],sea,4)
       if(mirror)s+=line(base[i],at(1,i,-t),gold,2,'4 5')
       return hypot(x-base[i][0],y-base[i][1])/49
    })
    return {s,ls}
 }
 data.assembly={title:'三腿读数相同 · 改变装配分支',param:['转角大小',0,90,60,1,'°'],display:q=>{
    const {s,ls}=triangleScene(q,0,true)
    return [s+readout('绿色 +'+q+'°','橙色 −'+q+'°','每条腿 '+fmt(ls[0])+' m'),
     '机架与平台的外接圆半径为 2 m 和 1 m。三根腿对应的平方长度都是 '+fmt(ls[0]**2)+' m²。'+(q?'两种朝向给出同一组读数。':'两个镜像分支在这里重合。')]}
 }
 data.tripod={title:'右移台面 · 三个读数怎样分开？',param:['中心 x',-.5,.5,.5,.025,' m'],display:x=>{
    const {s,ls}=triangleScene(60,x)
    return [s+readout('① '+fmt(ls[0])+' m','② '+fmt(ls[1])+' m','③ '+fmt(ls[2])+' m'),
     '台面保持 +60°，中心 y = 0。由最右机架铰点逆时针编号。三腿长度平方为 '+ls.map(l=>fmt(l*l)).join('、')+' m²。']}
 }
 data.platformLift={title:'六腿同长 · 固定偏航 60° 后改变高度',param:['高度',0,2,1,.05,' m'],display:h=>{
   const len=sqrt(3+h*h),v=h/len
   return [line([32,190],[209,190],pale,3)+line([209,190],[209,190-h*79],ink,3)+line([32,190],[209,190-h*79],sea,6)+dot([32,190])+dot([209,190-h*79])+label(122,219,'水平投影 √3 m')+
    readout('腿长 '+fmt(len)+' m','竖向投影比 '+fmt(v),'竖直升速 1 m/s'),
    '等角对称平台，图示一条腿的竖直截面。固定姿态纯升降时，每条腿的伸速为 '+fmt(v)+' m/s。高度为零时腿横置，微小抬升的一阶读数为零。']}
 }
 data.legRate={title:'同样逆时针转动 · 哪个分支的腿会缩短？',param:['平台角',-90,90,60,1,'°'],second:['平台角速度',-.2,.2,.1,.01,' rad/s'],presets:[['正分支',60,.1],['镜像',-60,.1],['对称点',0,.1]],display:(q,w=.1)=>{
    const {s,ls}=triangleScene(q),d=2*sin(q*rad)/ls[0],v=d*w
    return [s+readout('杆长 '+fmt(ls[0])+' m','伸速 '+fmt(v)+' m/s','每腿推力 10 N'),
     '三腿的伸速相同。合转矩 '+fmt(30*d)+' N·m，功率 '+fmt(30*v)+' W。'+(q===0?'此时三个长度都对瞬时偏航不敏感。':'台面中心固定，换分支时伸速方向随之改变。')]}
 }
 data.closure={title:'四杆装配 · 两圆交点与等号边界',param:['中心距 d',0,7,4,.05,' m'],presets:[['内切',2],['两个交点',4],['外切',6],['分离',6.5]],display:d=>{
   const a=[104,113],b=[104+d*21,113],ok=d>=2&&d<=6,touch=d===2||d===6
   const x=ok?(d*d+12)/(2*d):0,y=ok?sqrt(Math.max(0,16-x*x)):0
   const dotB=sign=>dot([104+x*21,113+sign*21*y],ink,5)
   return [graphDisk((x,y)=>[x,y],84,a)+graphDisk((x,y)=>[x,y],42,b,gold)+line(a,b,pale,2)+dot(a,sea,4)+dot(b,gold,4)+(ok?dotB(1)+dotB(-1):'')+
     panel(301,44,196,43,'半径 4 与 2 m')+panel(301,105,196,43,ok?(touch?'相切 · 一解':'相交 · 两解'):'无交点',gold)+label(400,187,'2 ≤ d ≤ 6 可装配'),
     ok?'以大圆中心为原点，交点的轴向投影 '+fmt(x)+' m，法向偏移大小 '+fmt(y)+' m。':d<2?'小圆完全位于大圆内部，圆周没有公共点。':'两圆相离，没有可闭合的装配。']}
 }
 data.syncXY={title:'共用一路进度 · 先到终点的一轴怎样改变笔迹？',param:['时间进度',0,100,60,1,'%'],display:i=>{
    const u=i/100,o=[35,166],p=[35+420*u,166-126*u],w=[35+420*u,166-126*Math.min(2*u,1)]
    return [line(o,[455,40],sea,4)+path([o,[245,40],[455,40]],gold,3)+dot(w,gold,6)+dot(p,sea,6)+label(110,23,'橙色 · y 轴抢先走完',gold)+label(340,170,'绿色 · 两轴同步',sea)+label(245,210,'x 向右 100 mm · y 向上 30 mm'),
     '对照用匀速段说明几何，未模拟起停。同步位置 '+vector(100*u,30*u)+' mm，y 轴提前完成时位置 '+vector(100*u,30*Math.min(2*u,1))+' mm。']}
 }
 const frame9=(title,x='进度 s',mid=false)=>line([37,185],[488,185],pale,2)+line([37,185],[37,28],pale,2)+label(39,19,title,ink,15,'start')+label(263,220,x,muted,15)+(mid?line([262,28],[262,185],pale,1,'3 4'):'')
 const curve9=(fn,k,col)=>path(Array.from({length:241},(_,i)=>[37+450*i/240,185-k*fn(i/240)]),col,3)
 data.polyTime={title:'同样用 1 s 走 100 mm · 三次与五次时标',param:['时间',0,1,.5,.01,' s'],display:t=>{
   const v=u=>600*u*(1-u),w=u=>3000*u*u*(1-u)**2
   return [frame9('速度 / (mm/s)','时间 0 至 1 s',true)+curve9(v,.8,sea)+curve9(w,.8,gold)+dot([37+450*t,185-.8*v(t)],sea)+dot([37+450*t,185-.8*w(t)],gold)+label(78,58,'三次',sea)+label(427,58,'五次',gold),
    '三次速度 '+fmt(v(t))+' mm/s，五次速度 '+fmt(w(t))+' mm/s。橙色曲线两端斜率为零，包围的总面积仍然是 100 mm。']}
 }
 function travel(D,S){
   const J=5000,A=500,V=200
   const d0=S?100:80
   let peak=V, tj=S?.1:0
   if(D<d0){
     if(S&&D<10){tj=Math.cbrt(D/(2*J));peak=J*tj*tj}
     else peak=S?(-50+sqrt(2500+4*A*D))/2:sqrt(A*D)
   }
   const a=S?J*tj:A,ta=peak/a+tj,tv=Math.max(0,(D-d0)/V),T=2*ta+tv
   const velocity=t=>t<tj?J*t*t/2:t<ta-tj?a*(t-tj/2):t<ta?peak-J*(ta-t)**2/2:peak
   const v=u=>velocity(Math.min(u,1-u)*T)
   return [frame9('速度 / (mm/s)','时间 0 至 '+fmt(T)+' s')+line([37,39],[487,39],pale,2,'5 5')+curve9(v,.73,sea)+
    dot([37+450*ta/T,185-.73*peak],gold,5)+dot([487-450*ta/T,185-.73*peak],gold,5)+
    label(478,23,'上限 200',muted,14,'end')+label(264,135,'行程 '+D+' mm',ink,17),
    '峰速 '+fmt(peak)+' mm/s，峰值加速度 '+fmt(a)+' mm/s²，匀速 '+fmt(tv)+' s。'+(D<d0?'未达限速，按距离反求峰速。':D===d0?'橙色两点重合，刚好达到限速。':'两点之间是匀速段。')]
 }
 const distButtons=[5,10,80,100,120,150].map(x=>[x+' mm',x])
 data.trapezoidRun={title:'梯形与三角形 · 加速度上限 500 mm/s²',param:['总行程',1,180,100,1,' mm'],presets:distButtons,display:d=>travel(d,false)}
 data.doubleRun={title:'双 S · 额外限制加加速度为 5000 mm/s³',param:['总行程',1,180,100,1,' mm'],presets:distButtons,display:d=>travel(d,true)}
 data.viaExtremum={title:'两端都在 x = 0 上 · 调整到达速度',param:['末端横向速度',0,1.5,1,.05,' m/s'],display:v=>{
   const g=t=>v*t*t*(t-1)
   return [line([37,48],[487,48],pale,2)+label(37,25,'横向位置 x / m',ink,15,'start')+path(Array.from({length:151},(_,i)=>[37+3*i,48-620*g(i/150)]),sea)+dot([337,48-620*g(2/3)],gold)+
     label(251,218,'时刻 0 至 1 s')+label(340,25,'u = 2/3 s',gold,15),
     '起点速度为零。最小横坐标 '+fmt(g(2/3))+' m。'+(v?'到达时若必须沿正 x 运动，到达前那一小段必然在负侧。':'此时整段横坐标恒为零。')]}
 }
 const cap9=s=>.5+8*(s-.5)**2
 data.phaseCone={title:'两轴共用的加速度区间 · 越过边界就无法保持',param:['进度 s',0,1,.5,.01,''],second:['进度速率',0,1.6,.6,.02,' s⁻¹'],display:(s,v=.6)=>{
    const B=cap9(s),u=B-v*v
    return [frame9('进度速度 / s⁻¹')+curve9(x=>sqrt(cap9(x)),90,sea)+dot([37+450*s,185-90*v],u<0?gold:ink,6)+
     label(260,26,u<0?'没有可行加速度':'可行',u<0?gold:sea,15),
     '当前位置的速率上界 '+fmt(sqrt(B))+' s⁻¹。'+(u<0?'两个电机的允许区间不相交。':'公共加速度区间 ['+fmt(-u)+', '+fmt(u)+'] s⁻²。可行仍要检查后续能否及时刹车。')]}
 }
 data.switching={title:'两端反推 · 先制动才能通过中点',param:['进度 s',0,1,.22,.001,''],presets:[['首次制动',.219],['中间切点',.5],['末次制动',.781]],display:s=>{
    const optimal=x=>{
      const p=Math.min(x,1-x),z=p-.5
      return sqrt(Math.max(0,p<=.218834?cap9(p)-8*z+4-10.5*exp(-2*p):cap9(p)+8*z+4-4*exp(2*z)))
    }
    return [frame9('进度速度 / s⁻¹','进度 0 至 1',true)+curve9(x=>sqrt(cap9(x)),94,gold)+curve9(optimal,94,sea)+dot([37+450*s,185-94*optimal(s)],ink,5)+label(469,19,'橙 · 约束上界',gold,15,'end'),
     '绿色轨迹速率 '+fmt(optimal(s))+' s⁻¹，局部上界 '+fmt(sqrt(cap9(s)))+' s⁻¹。'+(s===.5?'此处相切，允许加速度只有零。':s<.218834||s>.5&&s<.781166?'沿上界加速。':'沿下界减速。')]}
 }
 // The same vehicle appears first in physical space, then as its centre in the expanded obstacle map.
 data.passColumn={title:'慢慢走这条直线，车身还会碰到立柱吗？',param:['直线进度',0,100,50,1,'%'],
   presets:[['停在起点',0],['接近立柱',31],['经过正中',50],['停在终点',100]],display:i=>{
    const x=4*i/100-2,clear=hypot(x,.3)-.8,limit=sqrt(.55)
    const p=x=>[255+88*x,105],O=[255,131.4],C=p(x),col=clear<=0?gold:sea
    const svg=dot(O,ink,.45*88,'#cadad4')+line(p(-2),p(2),sea,3)+
     line(p(-limit),p(limit),gold,6)+line(O,C,ink,2,'3 4')+
     '<circle cx="'+C[0]+'" cy="105" r="30.8" stroke="'+col+'" stroke-width="3" fill="'+col+'" fill-opacity=".21"/>'+
     dot(C,col,4)+label(79,56,'S · −2 m')+label(431,56,'G · 2 m')+
     label(255,21,'车心横坐标 '+fmt(x)+' m',col,17)+
     panel(33,182,212,38,clear<=0?'车身与立柱重叠':'车身与立柱分离',col)+panel(256,182,222,38,'净间隙 '+fmt(clear)+' m',col)
    return [svg,'俯视图等比例。灰色为立柱，活动圆为小车。车心走到橙色线段上时无法通过。当前两心相距 '+fmt(clear+.8)+' m，车身与柱子半径合计 0.8 m。']
   }}
 data.cornerCut={title:'折线能通，换成二次曲线还能通过吗？',param:['控制点高度 h',.3,1.5,1,.01,' m'],
   presets:[['原折线',1],['曲线相切',1.3],['留 50 mm',1.4],['留 100 mm',1.5]],display:h=>{
    const q=(x,y)=>[249+81*x,150-81*y],S=q(-2,.3),G=q(2,.3),W=q(0,h)
    const poly=2*h/hypot(2,h-.3)-.8,curve=(h+.3)/2-.8
    const offset=d=>fmt(1000*d)+' mm'
    const result=d=>d < -1e-9?'侵入禁区':d<=1e-9?'刚好接触，不通过':d<.05-1e-9?'分离，余量不足':'满足 50 mm 余量'
    const trace=Array.from({length:101},(_,i)=>q(.04*i-2,.3+2*(h-.3)*i*(100-i)/10000))
    return [dot(q(0,0),pale,81*.8,'#eef4f1')+path([S,W,G],sea,3)+path(trace,gold,4)+dot(S,ink,4)+dot(G,ink,4)+dot(W,sea,5)+dot(trace[50],gold,4)+
     label(31,130,'S')+label(466,130,'G')+label(249,181,'车心禁区',muted)+
     label(81,25,'折线净间隙',sea)+label(81,48,offset(poly),sea,18)+label(426,25,'曲线净间隙',gold)+label(426,48,offset(curve),gold,18)+
     label(34,211,'单位 m',muted,15,'start')+label(483,211,'等比例俯视图',muted,15,'end'),
     '绿色折线经过控制点，'+result(poly)+'。橙色曲线的中点高度为 '+fmt(curve+.8)+' m，'+result(curve)+'。灰圆已包括车身半径，图中线条表示车心。']
   }}
 // Chapter 10. Geometry is computed in metres before the equal-axis map transform.
 {
  const rust='#a13b2a',wash='#fff0e1',mist='#e2f1ea'
  const circle10=([x,y],r,fill,col='none',w=1,dash='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
  const arrow10=(a,b,c=sea,w=3,r=8)=>{
    const t=atan2(b[1]-a[1],b[0]-a[0])
    const flank=u=>[b[0]-r*cos(t+u),b[1]-r*sin(t+u)]
    return line(a,b,c,w)+path([flank(.52),b,flank(-.52)],c,w)
  }
  const note10=(y,t,c=ink)=>label(406,y,t,c,16)
  const box10=(y,t,c=sea)=>panel(311,y,190,38,t,c)
  const map10=([x,y])=>[155+64*x,134-64*y]
  const pin10=(p,t,c=ink,off=-13)=>dot(map10(p),c,5)+label(map10(p)[0],map10(p)[1]+off,t,c,15)
  const wall10=(r=.8)=>circle10(map10([0,0]),r*64,wash,gold,1.5,'4 3')+circle10(map10([0,0]),.45*64,'#e5c4a1')+dot(map10([0,0]),gold,2)
  const sep10=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
  const foot10=(a,b)=>{
    const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,-(a[0]*x+a[1]*y)/(x*x+y*y||1)))
    return [a[0]+x*t,a[1]+y*t]
  }
  const S10=[-2,.3],G10=[2,.3],W10=[0,1]
  data.turnSweep={title:'转板扫碰 · 两端分离，中间会怎样',param:['板的朝向',0,10,5,.01,'°'],presets:[['起始',0],['刚接近',3.08],['已碰撞',3.1],['正中',5],['终点',10]],display:a=>{
    const p=([x,y])=>[255+196*x,66-196*y],o=p([0,0]),post=p([.9*cos(5*rad),.9*sin(5*rad)])
    const end=(r,angle)=>p([r*cos(angle*rad),r*sin(angle*rad)])
    const edge=Math.asin(1/30)/rad,gap=900*abs(sin((5-a)*rad))-30,hit=gap<=1e-10,c=hit?rust:sea
    const x=t=>55+40*t
    return [line(end(-1,0),end(1,0),pale,1.5,'4 3')+line(end(-1,10),end(1,10),pale,1.5,'4 3')+
     '<rect x="59" y="62.08" width="392" height="7.84" transform="rotate('+(-a)+' 255 66)" fill="'+c+'"/>'+dot(o,ink,4)+
     circle10(post,1.96,gold,'white',.7)+circle10(post,8,'none',gold,1.4)+line([post[0],post[1]-8],[post[0],23],gold,1.2)+label(421,17,'细柱',gold,15)+
     label(255,124,(hit?'接触或重叠':'分离')+' · 横向余量 '+fmt(gap)+' mm',c,17)+
     line([55,157],[455,157],pale,10)+
     '<rect x="'+x(5-edge)+'" y="151" width="'+80*edge+'" height="12" fill="'+rust+'"/>'+
     dot([x(a),157],ink,5,ink)+[0,5-edge,5+edge,10].map(t=>label(x(t),186,+t.toFixed(2)+'°',muted,15)).join('')+
     label(255,218,'深色带 · 接触或重叠的角度范围',rust,15),
     '板长 2 m、宽 40 mm，柱半径 10 mm。空心圈标出细柱位置，虚线为两端板中线。碰撞区间约 3.09° 至 6.91°。当前横向余量 '+fmt(gap)+' mm，'+(hit?'不能通过。':'此刻分离，整段转动仍会碰柱。')]
  }}
  data.diskGate={title:'圆盘绕柱 · 最近点在路标之前',param:['路标 W 高度',.3,1.5,1,.01,' m'],second:['要求净空',0,20,15,1,' cm'],presets:[['直行',.3,0],['只查路标',.81,0],['原路线',1,15],['抬高',1.1,15]],display:(y,b=15)=>{
    const w=[0,y],f=foot10(S10,w),gap=hypot(...f)-.8,ok=gap>b/100+1e-12,c=ok?sea:rust
    return [circle10(map10([0,0]),64*(.8+b/100),'none',muted,1.2,'3 4')+wall10()+
     path([S10,w,G10].map(map10),c,3)+line(map10([0,0]),map10(f),ink,1.7,'3 3')+
     circle10(map10(f),.35*64,'none',c,1.8)+pin10(S10,'S')+pin10(G10,'G')+pin10(w,'W',ink,-15)+dot(map10(f),c,3)+
     label(156,221,'圆柱 0.45 m · 小车 0.35 m',muted,15)+note10(32,'W 点间隙 '+fmt(y-.8)+' m')+
     box10(49,'全段 '+fmt(gap)+' m',ok?sea:gold)+note10(118,'须大于 '+fmt(b/100)+' m',muted)+
     box10(136,ok?'满足净空':gap<=0?'接触或穿柱':'净空不足',ok?sea:gold)+note10(205,'路长 '+fmt(2*sep10(S10,w))+' m'),
     '最小间隙 '+fmt(gap)+' m。图中空心圆是第一段最近处的车身，另一侧对称。'+(ok?'全线满足严格净空要求。':y-.8>b/100+1e-12?'只看路标会误放行。':'路标本身也未通过检查。')]
  }}
  data.astarRetry={title:'A* 回放 · 重开节点能省多少',param:['出队次数',0,5,4,1,' 次'],second:['允许重开',0,1,1,1,''],presets:[['发现 G',2,1],['关闭 A',4,0],['重开 A',3,1],['更新 G',4,1],['终点出队',5,1]],display:(k,reopen=1)=>{
    const nodes={S:[36,114],A:[145,43],B:[145,185],G:[258,43]},edges=[['S','A',3],['S','B',1],['B','A',1],['A','G',3]]
    const g={S:0},h={S:0,A:0,B:4,G:0},pred={},paths={S:['S']},open=['S'],closed=new Set(),order=[]
    const sort=()=>open.sort((a,b)=>g[a]+h[a]-g[b]-h[b])
    let done=false
    for(let i=0;i<k&&open.length;i++){
      const u=open.shift()
      order.push(u);closed.add(u)
      if(u==='G'){done=true;break}
      for(const [a,b,w] of edges)if(a===u&&g[u]+w<(g[b]??Infinity)&&(!closed.has(b)||reopen)){
        g[b]=g[u]+w;pred[b]=u;paths[b]=[...paths[u],b];closed.delete(b)
        if(!open.includes(b))open.push(b)
      }
      sort()
    }
    const route=paths.G||[]
    let svg=''
    for(const [a,b,w] of edges){
      const [x,y]=nodes[a],[u,v]=nodes[b],l=hypot(x-u,y-v),at=d=>[x+d*(u-x)/l,y+d*(v-y)/l]
      const on=route.some((p,i)=>p===a&&route[i+1]===b)
      svg+=arrow10(at(18),at(l-20),on?sea:pred[b]===a?muted:pale,on?4:2,9)
    }
    svg+=label(78,66,'3')+label(78,176,'1')+label(164,119,'1')+label(202,31,'3')
    for(const [a,p] of Object.entries(nodes)){
      const c=a===order.at(-1)?gold:closed.has(a)?muted:open.includes(a)?sea:pale
      svg+=circle10(p,17,closed.has(a)?'#f4f5f3':'white',c,2.5)+label(p[0],p[1]+6,a,ink,17)
    }
    const key=open.map(a=>a+' '+(g[a]+h[a])).join('  ·  ')||'空'
    return [svg+label(143,222,'边权 / s · 有向图',muted,15)+box10(10,reopen?'允许重开':'永久关闭',reopen?sea:gold)+
     note10(75,'已取出',muted)+note10(99,order.join(' → ')||'尚未开始')+note10(133,'待选节点与 f',muted)+note10(155,key)+
     box10(175,g.G==null?'尚未发现目标':(done?'返回 ':'暂计 ')+g.G+' s',done&&g.G===5?sea:gold),
     '仅 B 的启发值是 4 s，其余均为零。'+(done?'返回 '+g.G+' s，'+route.join(' → ')+'。'+(reopen?'更低代价已传到 G。':'B 到 A 的改进被跳过，第四次出队即结束。'):order.length===3?(reopen?'A 以 2 s 重新入队，下一轮才能改善 G。':'A 已关闭，代价 2 s 的前缀无法继续。'):g.G!=null?'已发现 G，暂计 '+g.G+' s。等 G 以最小有效键出队再停止。':'橙圈是刚取出的节点。按累计代价与启发值之和 f 排序。')]
  }}
  data.waveGrid={title:'反向波前 · 哪些格已经能回到目标',param:['扩张层数',0,14,10,1,' 层'],presets:[['目标',0],['第一圈',1],['左上角',10],['全覆盖',14]],display:n=>{
    const rows=['...............','.####....###...','...##....###...','...##..........','...##....#####.','..###....#####.','.........#####.']
    const d=rows.map(r=>[...r].map(c=>c==='#'?-1:null)),q=[[3,7]]
    d[3][7]=0
    for(let i=0;i<q.length;i++){
      const [r,c]=q[i]
      if(d[r][c]>=n)continue
      for(const [a,b] of [[r,c-1],[r,c+1],[r-1,c],[r+1,c]]){
        if(d[a]?.[b]!==null)continue
        d[a][b]=d[r][c]+1;q.push([a,b])
      }
    }
    let s=''
    d.forEach((r,i)=>r.forEach((v,j)=>{
      const col=v===-1?muted:v===null?'#f1f4f3':v===0?gold:v===n?sea:mist
      const x=52+27*j,y=7+27*i
      s+='<rect x="'+x+'" y="'+y+'" width="26" height="26" fill="'+col+'"/>'
      if(v!=null&&v>=0)s+=label(x+13,y+18,v,col===mist?ink:'white',15)
    }))
    return [s+label(255,220,'橙色 0 为目标 · 已标记 '+q.length+' / 71 格',ink,16),
     '四邻域每步费用为 1。深灰为障碍，浅灰尚未标记。'+(d[0][0]===null?'左上角尚未到达。':'左上角 '+d[0][0]+' 步。')+(d[2][2]===null?'继续扩张到第 14 层，查看第 3 行第 3 列。':'第 3 行第 3 列 '+d[2][2]+' 步。沿分值每步减 1 的邻格回到目标。')]
  }}
  data.stopReach={title:'相平面 · 来得及在限位前停住吗',param:['初速度',0,1.2,1,.01,' rad/s'],second:['角度限位',100,300,200,10,' mrad'],presets:[['初速减半',.5,200],['刚好停住',.8,160],['越过限位',1,200]],display:(v,m=200)=>{
    const limit=m/1000,end=v*v/4,hit=end>limit+1e-12,edge=abs(end-limit)<1e-12
    const pt=w=>[42+690*(end-w*w/4),177-117*w],l=42+690*limit,c=hit?rust:sea
    return [line([42,177],[301,177],pale,2)+line([42,177],[42,27],pale,2)+line([l,34],[l,177],gold,2,'5 4')+
     path(Array.from({length:61},(_,i)=>pt(v*(1-i/60))),c,3)+dot(pt(v),ink,4)+dot(pt(0),c,5)+
     (hit?dot(pt(sqrt(v*v-4*limit)),gold,4):'')+label(34,21,'角速度 / (rad/s)',ink,15,'start')+
     label(28,183,'0',muted,15)+label(l,199,limit+'',gold,14)+label(171,220,'关节角 / rad',ink,15)+
     box10(22,'停下时 '+Number(end.toFixed(5))+' rad',hit?gold:sea)+note10(90,'用时 '+fmt(v/2)+' s')+
     note10(120,'限位 '+limit+' rad',gold)+box10(144,edge?'恰在限位停住':hit?'无法及时停住':'有制动余量',edge||hit?gold:sea),
     '从零角以 2 rad/s² 的最大减速度制动，停车角 '+Number(end.toFixed(5))+' rad。'+(hit?'到限位时仍有 '+fmt(sqrt(v*v-4*limit))+' rad/s，后半段只是假设没有挡块的延长线。':edge?'理论上刚好停住，余量为零。':'角度余量 '+Number((limit-end).toFixed(5))+' rad。')]
  }}
  data.treeGrow={title:'RRT · 逐次尝试绕过立柱',param:['取样轮次',0,7,2,1,''],presets:[['第一次',1],['拒绝',2],['绕行',4],['抵达',7]],display:n=>{
    const samples=[G10,G10,[-1,1.2],W10,[1,1.2],G10,G10],names=['G','G','A','W','B','G','G']
    const tree=[{p:S10,id:'S',cost:0}],ids=['X','', 'A','W','B','P','G']
    let svg=wall10(),msg='起点已放入树。',detail='等待取样',fail=false
    for(let i=0;i<n;i++){
      const sample=samples[i],src=tree.reduce((a,b)=>sep10(a.p,sample)<=sep10(b.p,sample)?a:b)
      const r=sep10(src.p,sample),f=Math.min(1,1.2/r),p=src.p.map((x,j)=>x+f*(sample[j]-x))
      const gap=hypot(...foot10(src.p,p))-.8
      fail=gap<=0
      if(i===n-1)svg+=circle10(map10(sample),11,'none',gold,1.8,'3 2')+line(map10(src.p),map10(sample),muted,1,'4 4')
      svg+=line(map10(src.p),map10(p),fail?rust:sea,fail?3:3.4,fail?'5 4':'')
      if(!fail)tree.push({p,id:ids[i],cost:src.cost+sep10(src.p,p)})
      else svg+=dot(map10(p),rust,4)
      detail='样本 '+names[i]+' · 最近 '+src.id
      msg=detail+'。本段最小间隙 '+fmt(gap)+' m，'+(fail?'穿柱，拒绝本次扩展。':'加入 '+ids[i]+'。')
    }
    if(n<7)svg+=pin10(G10,'G',gold,25)
    for(const node of tree)svg+=pin10(node.p,node.id,ink,node.id==='G'?25:node.id==='X'?23:-13)
    return [svg+label(155,221,'橙色虚圈为本轮样本',muted,15)+note10(32,detail)+
     box10(50,n?(fail?'拒绝新边':n===7?'目标已接通':'接受新边'):'初始化',fail?gold:sea)+
     note10(121,'已插入 '+(tree.length-1)+' 条边')+note10(150,'树有 '+tree.length+' 个节点')+
     box10(171,'累计 '+fmt(tree.at(-1).cost)+' m'),
     msg+(n===7?'回溯路径总长 '+fmt(tree.at(-1).cost)+' m。':'单步至多 1.2 m，累计值为根到最新成功节点的距离。')]
  }}
  data.arcCheck={title:'局部运动 · 左转圆弧与弦',param:['左转进度',0,90,45,1,'°'],presets:[['起点',0],['半程',45],['终点',90]],display:a=>{
    const pt=(x,y)=>[56+159*x,190-159*y],turn=t=>pt(sin(t),1-cos(t)),u=a*rad
    const foot=pt(.5,.5),post=turn(PI/4),p=turn(u),gap=2*abs(sin((u-PI/4)/2))-.1,hit=gap<=1e-12
    return [path([pt(0,0),pt(1,0),pt(1,1)],pale,1.2)+line(pt(0,0),pt(1,1),muted,2,'5 4')+
     line(foot,post,muted,1.5,'3 3')+circle10(post,15.9,wash,gold,1.5)+
     path(Array.from({length:91},(_,i)=>turn(i*rad)),pale,3)+path(Array.from({length:a+1},(_,i)=>turn(i*rad)),sea,4)+
     dot(foot,muted,3)+dot(p,hit?rust:sea,5)+arrow10(p,[p[0]+22*cos(u),p[1]-22*sin(u)],ink,2,7)+
     label(40,208,'起点',ink,15)+label(251,37,'终点',ink,15)+label(137,220,'半径 1 m · 逆时针',muted,15)+
     box10(20,'当前 '+fmt(gap)+' m',hit?gold:sea)+note10(89,'圆弧最小 −0.1 m',rust)+note10(123,'弦最小 0.193 m',muted)+
     box10(149,hit?'当前碰撞':'当前分离',hit?gold:sea),
     '实际轨迹当前间隙 '+fmt(gap)+' m。圆障碍半径 0.1 m，圆心位于转弯半程。虚线弦没有碰障，真实圆弧却经过圆心。箭头表示车头方向。']
  }}
  data.roadmap={title:'PRM · 车身变宽后哪些边失效',param:['构型禁区半径',.8,.95,.85,.001,' m'],presets:[['原车',.8],['刚好还能走',.843],['两边失效',.844],['加宽后',.85]],display:r=>{
    const p={S:S10,X:[-1.1,.3],A:[-1,1.2],W:W10,B:[1,1.2],Y:[1.1,.3],G:G10}
    const clear=hypot(...foot10(p.X,p.W)),short=clear>r+1e-12
    const route=short?'SXWYG':'SXAWBYG'
    let svg=wall10(r),len=0
    for(const edge of ['SX','XA','AW','WB','BY','YG','XW','WY']){
      const a=p[edge[0]],b=p[edge[1]],live=hypot(...foot10(a,b))>r+1e-12,on=route.includes(edge)
      svg+=line(map10(a),map10(b),!live?rust:on?sea:pale,on?4:2,live?'':'4 4')
      if(on)len+=sep10(a,b)
    }
    for(const [id,q] of Object.entries(p))svg+=pin10(q,id,ink,'XY'.includes(id)?24:-13)
    return [svg+label(152,222,'实线通行 · 虚线失效',muted,15)+box10(17,short?'六条边有效':'两条边失效',short?sea:gold)+
     note10(83,'W 的度数 '+(short?4:2))+note10(115,'车半径 '+fmt(r-.45)+' m')+
     box10(138,'路长 '+fmt(len)+' m')+note10(208,route.split('').join(' · ')),
     'XW 与 WY 的最小中心距约 '+clear.toFixed(5)+' m。'+(short?'从 X 可直接到 W。':'五个路标仍自由，但须经 A 和 B 绕行。')+'不含两条接入边，路网剩 '+(short?6:4)+' 条边。']
  }}
  data.potentialWell={title:'势场 · 为什么会停在目标以外',param:['当前位置 q',.7,3.3,2,.01,''],second:['截断远处斥力',0,1,0,1,''],presets:[['目标处',1,0],['原平衡点',2,0],['截断后',2,1],['新平衡点',1,1]],display:(q,cut=0)=>{
    const g=x=>cut?Math.max(0,1/x-1/.8):1/x
    const P=x=>.5*(x-1)**2+4*g(x)**2
    const F=1-q+8*g(q)/q**2,x=a=>30+(a-.7)*102,y=a=>180-18*a
    const eq=cut?1:2
    return [line([30,180],[300,180],pale,1.6)+line([30,180],[30,22],pale,1.6)+
     line([x(1),180],[x(1),25],gold,1.6,'4 4')+line([x(eq),180],[x(eq),y(P(eq))],muted,1.5,'3 3')+
     path(Array.from({length:261},(_,i)=>{const a=.7+i/100;return [x(a),y(P(a))]}),sea,3)+
     circle10([x(eq),y(P(eq))],7,'white',sea,2)+dot([x(q),y(P(q))],ink,3,ink)+
     label(168,22,'总势 P · 无量纲',ink,15)+label(x(1),202,'1',gold)+label(x(2),202,'2',muted)+label(x(3),202,'3',muted)+
     label(164,222,'位置 q · 虚线为目标',muted,14)+box10(14,cut?'斥力范围 0.8':'斥力无截断',cut?sea:gold)+
     note10(81,'总势 '+fmt(P(q)))+note10(113,'合力 '+fmt(F))+box10(132,abs(F)<1e-10?'平衡':F>0?'向右 →':'← 向左')+note10(202,'稳定位置 '+eq),
     '当前总势 '+fmt(P(q))+'，合力 '+fmt(F)+'。'+(cut?'距离达到 0.8 后斥力消失，最低点回到目标 1。':'目标 1 处仍有排斥，最低点在 2。')+'黑点表示当前位置，空心圈表示稳定位置。']
  }}
  data.pointPush={title:'控制点排斥 · 同一股力传到两个关节',param:['肘角',-140,140,90,1,'°'],presets:[['反向',-90],['伸直',0],['原姿态',90]],display:q=>{
    const a=q*rad,x=1+.5*cos(a),y=.5*sin(a),d=hypot(x-.5,y,.25),k=2/d**4
    const fx=k*(x-.5),fy=k*y,t=x*fy-y*fx,u=(x-1)*fy-y*fx
    const p=(x,y)=>[36+x*141,115-y*141],o=p(0,0),e=p(1,0),w=p(x,y),b=p(.5,0)
    const n=hypot(fx,fy),tip=[w[0]+32*fx/n,w[1]-32*fy/n]
    return [path(Array.from({length:141},(_,i)=>p(1+.5*cos((2*i-140)*rad),.5*sin((2*i-140)*rad))),pale,1.5)+
     line(o,e,sea,8)+line(e,w,sea,8)+line(b,w,gold,1.5,'4 4')+dot(o,ink,6)+dot(e,ink,6)+
     circle10(b,5,wash,gold,2)+arrow10(w,tip,gold,3)+dot(w,ink,5)+label(36,143,'肩')+
     label(179,q<0?96:144,'肘')+label(108,q<0?96:144,'障碍投影',gold,14)+label(151,220,'平面投影 · 橙箭头只示力的方向',muted,14)+
     note10(35,'点距 '+fmt(d)+' m')+box10(53,'肩 '+fmt(t)+' N·m')+box10(103,'肘 '+fmt(u)+' N·m',gold)+
     note10(170,'竖向力 '+fmt(.25*k)+' N')+note10(201,'总功率 '+fmt(t+2*u)+' W'),
     '点力 ('+fmt(fx)+', '+fmt(fy)+', '+fmt(.25*k)+') N。肩、肘力矩分别为 '+fmt(t)+'、'+fmt(u)+' N·m。障碍点低于平面 0.25 m，竖向分量不做虚功。功率按两轴瞬时角速度 1、2 rad/s 计算。']
  }}
 }
// Chapter 11. Compare exact responses with the same initial conditions.
 {
  const lamp=(x,y,t,col=ink)=>label(x,y,t,col,15)
  const chart=(f,p,col)=>path(Array.from({length:261},(_,i)=>p(i/260,f(i/260))),col,3)
  const frame=(p,unit,max)=>line(p(0,0),p(1,0),pale,2)+line([32,33],[32,190],pale,2)+
   lamp(110,21,unit)+lamp(172,220,'时间 0 至 '+max+' s')
  const side=(y,t,c=sea)=>panel(313,y,189,39,t,c)
  data.penContact={title:'固定笔尖位置，板材换硬以后会怎样？',param:['笔尖相对板面位置',-1,3,2,.1,' mm'],second:['接触刚度',1,5,2,1,' N/mm'],
    presets:[['悬空',-1,2],['刚接触',0,2],['压入 2 mm',2,2],['换硬板',2,4],['恢复 4 N',1,4]],display:(x,k=2)=>{
      const z=141+26*x,force=k*Math.max(x,0),c=force===4?sea:gold
      return [rect(Math.max(z,141),45,285-Math.max(z,141),118,'#d8e9e2')+line([141,34],[141,176],muted,2,'5 5')+
       rect(z-95,92,71,23,ink)+path([[z-24,92],[z,103.5],[z-24,115]],c,3)+dot([z,103.5],c,3)+
       lamp(141,22,'未受压的板面')+lamp(155,205,'向右压入 · 每格 1 mm')+
       [-1,0,1,2,3].map(i=>line([141+26*i,168],[141+26*i,180],muted,1.5)).join('')+
       side(32,'目标 4 N')+side(87,'实际 '+fmt(force)+' N',c)+side(142,'需要压入 '+fmt(4/k)+' mm'),
       '单向弹性接触，忽略摩擦和动态力。'+(x<0?'笔尖仍离板面 '+fmt(-x)+' mm，接触力为零。':'刚度乘压入量得到 '+fmt(force)+' N。')+
       (force===4?'恰好符合目标。':'与目标的差为 '+fmt(4-force)+' N。')+(k<4/3?'所需深度超出本图调节范围。':'')]
    }}
  data.decayBand={title:'一个时间常数后还剩多少误差？',param:['观察时刻',0,.6,.1,.001,' s'],
    presets:[['一个时间常数',.1],['仍在带外',.391],['已进带',.392],['常用估计',.4]],display:t=>{
      const p=(s,y)=>[32+s*257,178-y*137],f=s=>exp(-6*s),y=f(t/.6)
      return [frame(p,'误差比例 · 初始为 1',.6)+line(p(0,.02),p(1,.02),gold,1.7,'5 3')+
       chart(f,p,sea)+dot(p(t/.6,y),ink,5)+lamp(230,159,'2% 界线',gold)+
       side(29,'剩余 '+fmt(100*y)+'%')+side(83,fmt(100*y)+' mrad')+side(137,y<=.02?'持续在带内':'仍在带外',y<=.02?sea:gold),
       '初始误差 100 mrad，时间常数 0.1 s。指数曲线单调下降，约在 0.3912 s 进入 ±2 mrad 的误差带。数值按未舍入的结果判定。']
    }}
  data.dampingThree={title:'从静止释放 · 同一弹簧的三条回正曲线',param:['经过时间',0,1,.4,.001,' s'],
    presets:[['初态',0],['欠阻尼第一谷',.363],['0.4 s',.4],['临界曲线进带',.584]],display:t=>{
      const p=(s,y)=>[32+257*s,157-115*y],h=sqrt(75)
      const fast=s=>exp(-5*s)*(cos(h*s)+5*sin(h*s)/h),crit=s=>(1+10*s)*exp(-10*s),slow=s=>(4*exp(-5*s)-exp(-20*s))/3
      let svg=frame(p,'归一误差 · 初始为 1',1)+line(p(t,1),p(t,-.2),pale,1,'3 5')
      for(const [f,c] of [[slow,ink],[crit,sea],[fast,gold]])svg+=chart(f,p,c)+dot(p(t,f(t)),c,4)
      for(const [i,f,c,s] of [[0,fast,gold,'欠阻尼'],[1,crit,sea,'临界'],[2,slow,ink,'过阻尼']])svg+=label(403,58+i*49,s+' '+fmt(100*f(t))+'%',c,17)
      return [svg+lamp(405,203,'按初始偏差的百分比'),
       '质量 1 kg，刚度 100 N/m。橙、绿、深蓝曲线的阻尼分别为 10、20、25 N·s/m。负值表示已经越过目标。临界曲线在 '+t+' s 还剩 '+fmt(100*crit(t))+'%。']
    }}
  data.rampError={title:'目标匀速转动 · 三种控制器留下多少位置误差？',param:['经过时间',0,1,.1,.005,' s'],
    presets:[['起步',0],['PI 最大偏差',.1],['0.5 s',.5],['1 s',1]],display:t=>{
      const p=(s,y)=>[32+257*s,179-2.55*y],P=s=>50*(1-exp(-20*s)),PI=s=>1000*s*exp(-10*s)
      return [frame(p,'落后角度 / mrad',1)+line(p(t,0),p(t,52),pale,1,'3 5')+
       chart(P,p,gold)+chart(PI,p,sea)+line(p(0,0),p(1,0),ink,2,'6 4')+
       dot(p(t,P(t)),gold,4)+dot(p(t,PI(t)),sea,4)+dot(p(t,0),ink,3)+
       side(32,'P　'+fmt(P(t))+' mrad',gold)+side(87,'PI　'+fmt(PI(t))+' mrad')+lamp(407,166,'前馈加反馈　0 mrad'),
       '目标速度 1 rad/s，初始误差与积分均为零。P 靠 50 mrad 的稳态落后维持速度。PI 峰值约 36.79 mrad，随后衰减。准确的速度前馈在理想模型里从起点就能跟上。']
    }}
  data.speedParts={title:'速度请求如何相加，什么时候会超过驱动上限？',param:['当前位置误差',-40,40,20,1,' mrad'],second:['积分状态',-4,4,1,1,' mrad·s'],
    presets:[['同步',0,0],['落后',20,1],['反向修正',-20,-1],['饱和',40,4]],display:(e,z=1)=>{
      const a=.02*e,b=.1*z,req=1+a+b,out=Math.min(1.6,req),pos=v=>99+124*v
      let svg=line([pos(0),20],[pos(0),185],pale,1.5)+line([pos(1.6),20],[pos(1.6),185],gold,1.5,'5 3')
      for(const [i,x,y,title,c] of [[0,0,1,'前馈',ink],[1,1,1+a,'比例',sea],[2,1+a,req,'积分',gold],[3,0,out,'实际',ink]]){
        const r=36+i*43
        svg+=lamp(38,r+5,title,c)+line([pos(x),r],[pos(y),r],c,6)+dot([pos(y),r],c,4)+lamp(443,r+5,fmt(y-x)+' rad/s',c)
      }
      return [svg+lamp(223,209,'橙色虚线 · 示例上限 1.6 rad/s',gold),
       '前馈 1，比例 '+fmt(a)+'，积分 '+fmt(b)+'，合计 '+fmt(req)+' rad/s。'+(req>1.6+1e-10?'执行器饱和。':'没有超过上限。')+'当前误差变化率为 '+fmt(1-out)+' rad/s。上下限均按 1.6 rad/s 的幅值计。']
    }}
  data.poseArc={title:'相同姿态误差下，笔尖经过哪里？',param:['剩余角度比例',0,100,50,1,'%'],
    presets:[['出发',100],['剩一半',50],['接近终点',10],['极限位置',0]],display:i=>{
      const r=i/100,a=PI*r/2,p=(x,y)=>[47+x*167,194-y*167],arc=u=>p(sin(PI*u/2),1-cos(PI*u/2))
      const A=arc(r),B=p(r,r)
      return [line(p(0,0),p(0,1),pale,1.5)+line(p(0,0),p(1,0),pale,1.5)+line(p(0,1),A,pale,1.5,'3 3')+
        path(Array.from({length:91},(_,j)=>arc(j/90)),sea,3)+line(p(0,0),p(1,1),gold,3)+dot(A,sea,6)+dot(B,gold,5)+
        lamp(38,217,'目标')+lamp(243,23,'起点')+lamp(160,217,'正方形边长 1 m')+
        lamp(385,38,'姿态角 '+fmt(90*r)+'°')+side(52,'圆弧 '+vector(sin(a),1-cos(a)))+side(105,'直线 '+vector(r,r),gold)+
        lamp(404,181,'点距 '+fmt(hypot(sin(a)-r,1-cos(a)-r))+' m'),
        '平面横轴向右，纵轴向上，坐标单位 m。比例增益 1 s⁻¹。'+(r?'经过 '+fmt(-Math.log(r))+' s，工具绕 z 轴仍有 '+fmt(90*r)+'° 偏差。':'精确终点是时间趋向无穷时的极限。')+'绿色按螺旋误差缩小，橙色把平移与旋转分开。']
    }}
 }
 // Chapter 11. Forces use the action on the environment through §11.6, external load in §11.7.
 {
  const rust='#a03b27', blue='#325d94'
  const note=(y,t,c=ink,s=16)=>label(405,y,t,c,s)
  const box=(y,t,c=sea)=>panel(308,y,194,38,t,c)
  const rounded=(n,d=4)=>Number(n.toFixed(d))
  const chart=({xmax,lo,hi,xt,yt,title,xname,series,now,active=-1})=>{
    const x=t=>43+235*t/xmax,y=v=>177-137*(v-lo)/(hi-lo)
    let svg=label(160,20,title,ink,16)+line([43,35],[43,177],pale,1.6)
    for(const v of yt)svg+=line([43,y(v)],[278,y(v)],pale,v===0?1.8:1,v===0?'':'3 4')+label(35,y(v)+5,v,muted,14,'end')
    for(const t of xt)svg+=line([x(t),177],[x(t),181],muted,1)+label(x(t),198,t,muted,14)
    svg+=label(160,221,xname,ink,15)+line([x(now),33],[x(now),177],muted,1.4,'4 4')
    series.forEach(([f,col],i)=>{
      const primary=active<0||active===i
      svg+=path(Array.from({length:121},(_,j)=>{const t=j*xmax/120;return [x(t),y(f(t))]}),primary?col:pale,primary?3.2:1.8)
    })
    series.forEach(([f,col],i)=>{
      if(active<0||active===i)svg+=dot([x(now),y(f(now))],col,4,'white')
    })
    return svg
  }
  const shade=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
  const arrow=(a,b,c,w=3)=>{
    const t=atan2(b[1]-a[1],b[0]-a[0]),wing=u=>[b[0]-8*cos(t+u),b[1]-8*sin(t+u)]
    return line(a,b,c,w)+path([wing(.55),b,wing(-.55)],c,w)
  }
  data.pidWindow={title:'积分增益 · 三个根何时越过虚轴',param:['积分增益 Kᵢ',0,12,1,.001,' N·m/(rad·s)'],presets:[['仅 PD',0],['双根相遇',.686],['图中增益',1],['到达虚轴',9.261],['超过上界',10]],display:k=>{
    // s(s+2.1)^2 + 2K_i = 0. Bracket the leftmost real root -p, then deflate.
    let a=2.1,b=5
    for(let j=0;j<54;j++){
      const p=(a+b)/2
      if(p*(p-2.1)**2<2*k)a=p
      else b=p
    }
    const p=(a+b)/2,mid=(p-4.2)/2,disc=mid**2-(p-2.1)**2
    const pair=abs(disc)<1e-11?0:sqrt(abs(disc)),real=disc>=0
    const roots=k===0?[[-2.1,0],[-2.1,0]]:[[-p,0],real?[mid+pair,0]:[mid,pair],real?[mid-pair,0]:[mid,-pair]]
    const plane=([r,i])=>[222+34*r,112-34*i]
    const edge=abs(k-9.261)<1e-10,stable=k<9.261&&!edge
    const state=!k?'二阶 PD':edge?'临界 · 等幅振荡':stable?'三阶稳定':'不稳定'
    let svg=shade(40,26,182,172,'#edf7f3')+shade(222,26,59,172,'#fff1e6')+
      line([40,112],[281,112],muted,1.3)+line([222,26],[222,198],muted,1.3)+label(222,19,'虚部',muted,14)+label(259,133,'实部',muted,14)
    for(const j of [-4,-2,0])svg+=label(222+34*j,133,j,muted,14)
    for(const j of [-2,2])svg+=label(238,117-34*j,j,muted,14)
    roots.forEach(([r,i],j)=>{
      const [x,y]=plane([r,i]),col=edge&&abs(i)>0?gold:r>1e-10?rust:sea
      if(j&&abs(roots[j-1][0]-r)<1e-8&&abs(roots[j-1][1]-i)<1e-8)svg+=dot([x,y],col,9,'none')
      else svg+=line([x-4,y-4],[x+4,y+4],col,2.8)+line([x-4,y+4],[x+4,y-4],col,2.8)
    })
    const rootText=([r,i])=>rounded(r,5)+(abs(i)<1e-9?'':(i>0?' + ':' − ')+fmt(abs(i))+'i')
    return [svg+label(160,220,'特征根 / s⁻¹ · 圆圈为重根',ink,15)+box(11,state,stable?sea:gold)+note(76,'根值 / s⁻¹',muted)+
      roots.map((u,j)=>note(101+25*j,rootText(u))).join('')+note(189,'积分上界 9.261',gold)+note(211,'N·m/(rad·s)',muted,14),
      '定点、恒负载近似。'+(!k?'去掉积分后只有两个 −2.1 s⁻¹ 的根。恢复姿态相关的重力后，水平目标的 PD 静差约 0.40832 rad。':
       edge?'两根恰在 ±2.1i，另一根为 −4.2 s⁻¹，误差不保证衰减。':
       stable?'三个根都在左半平面。增益继续增大时，要看最靠右的根是否越过虚轴。':'一对共轭根已越过虚轴，振荡会增长。')+
       '这里没有计入采样、迟滞与饱和。']
  }}
  data.computedTorque={title:'计算转矩 · 模型误差和限幅各损失多少',param:['转矩上限',.801,1.901,1.801,.01,' N·m'],second:['估计质心半径',5,15,10,1,' cm'],presets:[['准确',1.801,10],['少估 2 cm',1.801,8],['刚好送达',1.301,10],['限幅',1.201,10],['两种偏差',1.001,8]],display:(limit,r=10)=>{
    const grav=.0981*r,ask=.32+grav,out=Math.min(limit,ask),acc=2*(out-1.001),clip=ask>limit+1e-10
    const x=v=>27+135*v,bar=(y,v,c)=>shade(27,y,135*v,17,c)
    const legend=(y,t,v,c)=>label(27,y,t,c,15,'start')+label(290,y,rounded(v)+' N·m',ink,15,'end')
    return [legend(25,'准确需求',1.301,blue)+bar(34,1.301,blue)+legend(80,'模型请求',ask,sea)+bar(89,ask,sea)+
      legend(135,'轴端实际',out,clip?gold:sea)+bar(144,out,clip?gold:sea)+
      line([x(limit),85],[x(limit),112],rust,2,'4 3')+line([x(limit),140],[x(limit),169],rust,2,'4 3')+
      label(157,192,'竖虚线 · 转矩上限',rust,15)+label(157,216,'三条横柱共用零点与比例',muted,14)+
      box(10,clip?'请求被限幅':'请求可送达',clip?gold:sea)+
      note(78,'计划 1 rad/s²',muted)+note(102,'指令 0.6 rad/s²',blue)+
      box(118,'实际 '+rounded(acc)+' rad/s²',abs(acc-.6)<1e-10?sea:gold)+note(184,'指令减实际',muted)+note(209,rounded(.6-acc)+' rad/s²'),
      '角加速度单位均为 rad/s²。质量 1 kg，真实半径 10 cm，当前位置水平。模型请求 '+rounded(ask)+' N·m，轴端送达 '+rounded(out)+
      ' N·m。实际角加速度 '+rounded(acc)+' rad/s²。按指令减实际，模型贡献 '+rounded(2*(1.301-ask))+'，限幅贡献 '+rounded(2*(ask-out))+' rad/s²。']
  }}
  data.massCross={title:'肩轴独自出力 · 肘轴为什么反向加速',param:['肘角',0,180,90,1,'°'],second:['肩轴净转矩',-4,4,4,1,' N·m'],presets:[['伸直',0,4],['直角',90,4],['折回',180,4],['反向',90,-4],['卸力',90,0]],display:(q,t=4)=>{
    const a=u=>t/(4-cos(u*rad)**2),b=u=>-(1+cos(u*rad))*a(u),c=cos(q*rad)
    return [chart({xmax:180,lo:-3,hi:3,xt:[0,45,90,135,180],yt:[-3,0,3],title:'初始角加速度 / (rad/s²)',xname:'肘角 / °',series:[[a,sea],[b,gold]],now:q})+
      note(32,'肘轴净转矩 0 N·m')+box(52,'肩 '+fmt(a(q))+' rad/s²')+box(101,'肘 '+fmt(b(q))+' rad/s²',gold)+
      note(171,'交叉惯量',muted)+note(199,fmt(1+c)+' kg·m²'),
      '两轴从静止起动，重力已补偿。肩加速度 '+fmt(a(q))+' rad/s²，肘相对加速度 '+fmt(b(q))+' rad/s²。'+
      (t===0?'两轴的净转矩都为零，两条曲线重合。':q===180?'该姿态交叉惯量恰好为零。':q===90?'第二杆绝对角加速度为零，肘点仍会移动。':'两角加速度相加才是第二杆的绝对角加速度，本点为 '+fmt(a(q)+b(q))+' rad/s²。')]
  }}
  data.forceLoop={title:'力误差 · 积分如何接手恒定偏差',param:['接触时间',0,1,.25,.01,' s'],second:['力积分增益',0,24,12,1,' s⁻¹'],presets:[['初始',0,12],['一个时间常数',.25,12],['一秒后',1,12],['关积分',1,0]],display:(t,k=12)=>{
    const e=x=>exp(-k*x/3),z=k?3*(1-e(t))/k:t
    return [chart({xmax:1,lo:0,hi:3,xt:[0,.25,.5,.75,1],yt:[0,1,2,3],title:'偏差的两部分 / N',xname:'时间 / s',series:[[x=>3*e(x),sea],[x=>3*(1-e(x)),gold]],now:t})+
      note(30,'误差 '+rounded(e(t))+' N')+box(45,'3e = '+rounded(3*e(t))+' N')+box(93,'Kᵢ z = '+rounded(k*z)+' N',gold)+
      note(162,'积分 '+rounded(z)+' N·s')+note(196,'两项和为 3 N',muted),
      '准静态、持续接触。按式 11.49 与 11.51 重推，比例增益为 2，移项后系数为 1 + 2。'+
      (k?'误差衰减率 '+rounded(k/3)+' s⁻¹。':'关闭积分后误差保持 1 N，所示积分仅作记录。')+
      '当前误差 '+rounded(e(t))+' N，积分 '+rounded(z)+' N·s。两条曲线画的是 3e 和积分修正量，单位都是 N。']
  }}
  data.forceSplit={title:'斜导轨 · 运动用力为何不沿导轨',param:['水平等效质量',.5,5,2,.1,' kg'],second:['水平驱动力',1,4,3,1,' N'],presets:[['等质量',1,3],['水平较重',2,3],['水平较轻',.5,3],['增力',2,4]],display:(m,f=3)=>{
    const u=f/(m+1),p=m*u,pt=(x,y)=>[36+56*x,181-56*y],o=pt(0,0),a=pt(p,u),b=pt(f,0)
    return [line(o,pt(0,2.9),pale,1.5)+line(o,pt(4.4,0),pale,1.5)+
      line(o,pt(2.75,2.75),muted,1.5,'4 4')+
      arrow(o,b,blue,3)+arrow(o,a,sea,3)+arrow(a,b,gold,3)+dot(o,ink,3)+dot(a,sea,3)+
      label(56,21,'y / N',muted,14)+label(278,201,'x / N',muted,14)+
      label(146,220,'虚线表示导轨方向',muted,15)+
      note(24,'驱动 ('+f+', 0) N',blue)+box(40,'运动 ('+fmt(p)+', '+fmt(u)+')')+
      box(87,'约束 ('+fmt(u)+', −'+fmt(u)+')',gold)+note(154,'两向加速度相同',muted)+note(180,fmt(u)+' m/s²')+
      note(213,abs(m-1)<1e-10?'此时可平分':'不能直接平分',abs(m-1)<1e-10?sea:gold),
      '直轨 x − y = 1 m，竖向质量 1 kg，偏置已补偿。蓝色驱动力分成绿色运动作用 ('+fmt(p)+', '+fmt(u)+') N 和橙色对轨作用 ('+
      fmt(u)+', '+fmt(-u)+') N。两者首尾相接。'+(abs(m-1)<1e-10?'此时运动用力正好平行于导轨。':'运动用力先除以各向质量，得到的加速度才平行于导轨。')]
  }}
  data.handSpring={title:'手柄受推 · 四牛顿会把弹簧压多远',param:['施力时间',0,3,.746,.002,' s'],second:['临界阻尼模式',0,1,0,1,''],presets:[['起步',0,0],['接近首峰',.746,0],['临界对照',.746,1],['三秒后',3,0]],display:(t,crit=0)=>{
    const w=sqrt(17.75),n=sqrt(20),b=crit?4*n:6
    const under=x=>100*(1-exp(-1.5*x)*(cos(w*x)+1.5*sin(w*x)/w)),critical=x=>100*(1-(1+n*x)*exp(-n*x))
    const mm=crit?critical(t):under(t),v=crit?2*t*exp(-n*t):2*exp(-1.5*t)*sin(w*t)/w
    const acc=(4-b*v-.04*mm)/2,peak=PI/w
    return [chart({xmax:3,lo:0,hi:150,xt:[0,1,2,3],yt:[0,50,100,150],title:'手柄位移 / mm',xname:'时间 / s',series:[[under,sea],[critical,gold]],now:t,active:crit})+
      note(24,crit?'临界阻尼':'欠阻尼',crit?gold:sea)+note(49,'b = '+rounded(b,2)+' N·s/m',muted)+
      box(65,fmt(mm)+' mm',crit?gold:sea)+note(131,'速度 '+rounded(v)+' m/s')+note(159,'加速度 '+fmt(acc)+' m/s²')+
      note(200,'稳态位移 100 mm',blue),
      '从静止零位持续施加 4 N，质量 2 kg，刚度 40 N/m。浅色线是另一种阻尼，彩色线为当前选择。'+
      (crit?'临界阻尼下单调趋近终值。':'第一峰出现在 '+fmt(peak)+' s，峰值 '+fmt(under(peak))+' mm。')+
      '当前位移 '+fmt(mm)+' mm，弹簧项 '+rounded(.04*mm)+' N，阻尼项 '+rounded(b*v)+' N，惯性项 '+rounded(2*acc)+' N，三项相加为 4 N。']
  }}
  data.jointCurrent={title:'电流与轴端转矩 · 减速器损失了多少',param:['电机电流',1,2.5,2,.01,' A'],second:['正向稳态转矩损失',0,2,1,.25,' N·m'],presets:[['理想无损',2,0],['存在摩擦',2,1],['补足损失',2.2,1],['损失变大',2.2,2]],display:(i,loss=1)=>{
    const motor=.1*i,ideal=5*i,load=ideal-loss,delta=10-load,hit=abs(delta)<1e-10
    const x=t=>35+t*19
    return [label(151,21,'输出侧 / N·m',ink,16)+label(35,51,'理想输出 '+fmt(ideal),blue,15,'start')+
      shade(35,62,19*ideal,23,blue)+label(35,114,'负载 '+fmt(load),sea,15,'start')+label(278,114,'损失 '+fmt(loss),gold,15,'end')+
      shade(35,125,19*load,23,sea)+shade(x(load),125,19*loss,23,gold)+
      [62,125].map(y=>line([x(10),y-6],[x(10),y+31],rust,2,'3 3')).join('')+line([35,166],[x(12.5),166],pale,1.6)+
      [0,5,10,12.5].map(t=>label(x(t),186,t,muted,14)).join('')+label(158,216,'虚线 · 请求 10 N·m',rust,15)+
      note(31,'电机端 '+fmt(motor)+' N·m')+note(62,'减速比 50',muted)+
      box(83,hit?'恰好送达':(delta>0?'不足 ':'超出 ')+fmt(abs(delta))+' N·m',hit?sea:gold)+
      note(156,'达到请求所需电流',muted)+note(189,fmt((10+loss)/5)+' A',blue,18),
      '转矩常数 0.1 N·m/A。理想输出 '+fmt(ideal)+' N·m，减去损失后负载得到 '+fmt(load)+' N·m。'+
      '正向匀速时达到目标需 '+fmt((10+loss)/5)+' A。橙色只代表输出侧的转矩损失，此换算未计加速、反转或静摩擦。']
  }}
 }
// Planar contacts: force and velocity signs refer to the object being held.
 {
  const red='#a03725',blue='#235a86'
  const say=(y,s,c=ink)=>label(399,y,s,c,16)
  const cell=(y,s,c=sea)=>panel(296,y,206,36,s,c)
  const arrow=(a,b,c=sea,w=3)=>{
    const [x,y]=b,t=atan2(y-a[1],x-a[0]),r=Math.min(8,.65*hypot(y-a[1],x-a[0]))
    const wing=u=>[x-r*cos(t+u),y-r*sin(t+u)]
    return r<.01?dot(a,c,3,c):line(a,b,c,w)+path([wing(.55),b,wing(-.55)],c,w)
  }
  data.pushOnly={title:'单侧挡块 · 想抵消外力，要推还是拉？',param:['外力方向',0,360,45,1,'°'],
    presets:[['右上',45],['向左',180],['左下',225],['向下',270]],display:q=>{
     const x=cos(q*rad),y=sin(q*rad),ok=x<1e-9&&y<1e-9,o=[143,112]
     return [rect(96,65,94,94)+rect(79,83,12,59,muted)+rect(110,164,66,12,muted)+
      arrow(o,[143+86*x,112-86*y],gold)+arrow(o,[143-86*x,112+86*y],blue)+dot(o,ink,4)+
      label(143,215,'橙色为外力 · 蓝色为抵消力',muted,15)+say(37,'只查平移 · 外力 1 N')+
      cell(55,'左挡块 '+fmt(-x)+' N',x>1e-9?gold:sea)+cell(101,'下挡块 '+fmt(-y)+' N',y>1e-9?gold:sea)+
      say(180,ok?'两者均可提供':'需要拉力',ok?sea:red),
      '从向右开始逆时针计角。挡块只能沿正 x、正 y 推。'+(ok?'可以平衡这个方向的外力，若允许转动还要查力矩。':'出现负的所需反力，该平衡无法由这两个挡块维持。')]
   }}
  data.pointMode={title:'同一点的法向和切向速度 · 分离、滚动还是滑动？',
   param:['原点速度 vₓ',0,4,2,.1,' m/s'],second:['原点速度 vᵧ',-2,1,-1,.1,' m/s'],
   presets:[['滚动或粘着',2,-1],['左滑',0,-1],['分离',1,0],['穿透',2,-2]],display:(x,y=-1)=>{
    const a=x-2,b=y+1,ok=b>=0,c=ok?sea:red,O=[144,133],P=[144+48*a,133-48*b]
    const msg=b<0?'穿透 · 不可行':b>0?'B · 分离':a?'S · 滑动':'R · 无相对点速'
    return [rect(21,134,246,65,'#e6eae9')+line([21,133],[267,133],ink,2)+
     line([144,23],[144,199],muted,1.5,'5 5')+line([144,133],[P[0],133],blue,3)+
     line([P[0],133],P,gold,3)+arrow(O,P,c,4)+dot(O,ink,4)+label(143,220,'接触点 p = (1, 2) m')+
     say(28,'角速度 +1 rad/s')+cell(45,'切向 '+fmt(a)+' m/s')+cell(90,'法向 '+fmt(b)+' m/s',ok?sea:gold)+say(164,msg,c)+say(197,'内法向朝上',muted),
     '底面静止。转动给接触点增加 (−2, 1) m/s，叠加后为 '+vector(a,b)+' m/s。'+(b===0?'一阶法向速度为零，需检查后续间隙。':b<0?'必须更换候选运动。':'即将离开底面。')]
   }}
  data.contactSlice={title:'固定 vᵧ = 2 m/s · 三条约束能同时满足吗？',param:['角速度 ω',-.2,1.4,.5,.05,' rad/s'],second:['水平速度 vₓ',-1.3,1.3,.5,.05,' m/s'],
   presets:[['内部',.7,.2],['两条取等',1,1],['被侧面挡住',.5,1],['角速度过大',1.2,0]],display:(w,x=.5)=>{
    const q=(u,v)=>[63+136*u,113-73*v],s=[2-2*w,w-x,w+x],ok=s.every(v=>v>=-1e-9)
    return ['<polygon points="'+[q(0,0),q(1,1),q(1,-1)].join(' ')+'" fill="#cdeadd" stroke="'+sea+'" stroke-width="2"/>'+
     line(q(-.2,0),q(1.4,0),muted,1.2)+line(q(0,1.3),q(0,-1.3),muted,1.2)+dot(q(w,x),ok?sea:red,6)+
     label(113,20,'vₓ / (m/s)',muted,14)+label(145,224,'ω / (rad/s)',muted,14)+label(44,118,'0')+label(234,44,'(1, 1)',ink,14)+label(234,192,'(1, −1)',ink,14)+
     say(27,'各点法向速度 / (m/s)')+s.map((v,i)=>cell(39+42*i,'点 '+(i+1)+'　'+fmt(v),v < -1e-9?gold:sea)).join('')+
     say(202,ok?'全部非负':'有接触点穿透',ok?sea:red),
     '绿色三角形包括边界，要求 |vₓ| ≤ ω ≤ 1（按图中单位取数值）。'+(ok?'当前点满足三条一阶约束。':'至少违反了一条不穿透条件。')]
   }}
  data.pins={title:'同样四个法向 · 把右指从上角移到下角',param:['右指角位',0,1,1,1,''],
   presets:[['右上角',1],['右下角',0]],display:up=>{
    const A=[70,158],B=[226,up?80:158]
    return [rect(49,59,198,120,'#cbdad6')+rect(70,80,156,78,'white')+
     arrow(A,[17,158],sea)+arrow(A,[70,208],sea)+arrow(B,[279,B[1]],gold)+arrow(B,[226,B[1]+(up?-50:50)],gold)+
     dot(A,ink,4)+dot(B,ink,4)+(up?label(148,125,'2 × 1 矩形孔',muted,14):arrow([148,98],[148,154],red,4))+
     cell(15,'秩 = 3')+say(84,'试向下滑动 1 m/s')+say(117,up?'(0, 1, 0, −1)':'(0, 1, 0, 1)',up?red:sea)+
     cell(148,up?'一阶形封闭':'可以向下滑',up?sea:gold),
     '箭头表示两根手指对孔壁的四个法向，右侧按左、下、右、右指竖直方向列出法向速度。'+(up?'正权 (2, 1, 2, 1) 使合力与力矩全为零。满秩再加严格正权才排除全部非零一阶运动。':'下滑时两个接触分离，两个接触相对滑动，速度满足所有一阶约束。')]
   }}
  data.graspQuality={title:'四指移动 · 扭矩增大，最弱方向也会一直变强吗？',param:['偏心距 a',0,95,50,1,' mm'],presets:[['过中心',0],['25 mm',25],['50 mm',50],['75 mm',75]],display:a=>{
    const h=a/100,r=72*h,rho=Math.min(10,20*h/sqrt(1+2*h*h))
    const pts=[[78,109-r,1,0],[222,109+r,-1,0],[150+r,181,0,-1],[150-r,37,0,1]]
    return [rect(78,37,144,144)+line([78,109],[222,109],pale,1,'4 4')+line([150,37],[150,181],pale,1,'4 4')+
     pts.map(([x,y,i,j])=>arrow([x-31*i,y-31*j],[x,y],sea)).join('')+dot([150,109],ink,3)+
     say(32,'每指上限 10 N')+cell(48,'纯扭矩 '+fmt(.02*a)+' N·m')+cell(94,'球半径 '+fmt(rho)+' N',gold)+
     say(171,a===0?'力线共点':rho===10?'受合力上限约束':'偏心距仍有影响')+say(204,'力矩除以 0.1 m',muted),
     '正方形半边长 100 mm。纯扭矩上限为 2aU。缩放后的中心球半径反映任意方向都能承受的扰动，约从 a = 70.71 mm 起达到 10 N。']
   }}
  data.dryFriction={title:'向右拉物块 · 先算需求，再查摩擦上限',param:['外力 P',-8,8,4,.1,' N'],second:['摩擦系数 μ',0,1,.5,.05,''],
   presets:[['未到上限',4,.5],['临界',5,.5],['超过上限',6,.5],['反向',-4,.5]],display:(p,mu=.5)=>{
    const lim=10*mu,r=lim-abs(p),x=146-10*p
    return [rect(92,48,108,56)+line([21,105],[272,105],ink,2)+arrow([146,70],[146+12*p,70],gold)+
     line([36,169],[256,169],pale,2)+line([146-10*lim,169],[146+10*lim,169],sea,9)+dot([x,169],r< -1e-9?red:ink,5)+
     label(146,140,'所需静摩擦力 / N')+[-10,0,10].map(t=>label(146+10*t,197,t)).join('')+
     say(34,'正压力 10 N')+cell(52,'需求 '+fmt(-p)+' N')+cell(102,'幅值上限 '+fmt(lim)+' N')+say(184,abs(r)<1e-9?'在边界上':r>0?'仍有余量':'不能保持静止',r<0?red:sea),
     '橙色箭头是外力，点表示抵消外力所需的静摩擦。'+(r< -1e-9?'超出绿色区间，超出的需求量为 '+fmt(-r)+' N。未计算滑动后的加速度。':'静摩擦为 '+fmt(-p)+' N，余量 '+fmt(r)+' N。')]
   }}
  data.frictionDiamond={title:'同一摩擦锥 · 用四条棱近似会漏掉哪些力？',param:['切向方位角',0,90,45,1,'°'],second:['切力大小',0,6,4,.25,' N'],
   presets:[['沿坐标轴',0,4],['沿对角线',45,4],['圆周上',45,5],['超过真锥',45,5.5]],display:(q,f=4)=>{
     const c=cos(q*rad),s=sin(q*rad),lim=5/(abs(c)+abs(s)),o=[140,111],w=[140+16*f*c,111-16*f*s]
     return [dot(o,sea,80,'#e0f0ed')+path([[60,111],[140,31],[220,111],[140,191],[60,111]],gold,3)+
      line([39,111],[241,111],muted,1)+line([140,12],[140,210],muted,1)+arrow(o,w,ink)+dot(w,ink,4)+label(139,227,'切向力截面 · 两轴单位 N',muted,14)+
      cell(28,'圆截面 5 N')+cell(80,'菱形 '+fmt(lim)+' N',gold)+say(158,f>5?'真锥也不允许':f>lim+1e-9?'仅真锥允许':'两者都允许'),
      '正压力 10 N，μ = 0.5。沿此方向，内接近似最多表示 '+fmt(100*lim/5)+'% 的真实切力上限。菱形外、圆内的力会被误拒绝。']
   }}
  data.lineMoment={title:'沿作用线移动施力点 · 检查力矩有没有变',param:['沿力方向的参数 t',-.5,.5,0,.01,''],presets:[['下端',-.5],['最近点',0],['上端',.5]],display:t=>{
    const q=t=>[53+91*(1-t),157-91*(.5+2*t)],o=[53,157],w=q(t),x=1-t,y=.5+2*t
    return [line([28,157],[252,157],pale,1.5)+line([53,186],[53,13],pale,1.5)+line(q(-.74),q(.71),muted,2,'4 4')+
     line(o,q(0),gold,2,'3 4')+line(o,w,ink,2)+arrow([w[0]+22,w[1]+44],w,sea,4)+dot(w,sea,4)+
     label(33,180,'O')+label(242,177,'x / m',muted,14)+label(25,28,'y / m',muted,14)+
     label(144,218,'虚线为作用线 · 点为施力位置',muted,14)+say(34,'力 (−1, 2) N')+cell(53,vector(x,y)+' m')+cell(105,'力矩 '+fmt(2*x+y)+' N·m')+
     say(184,'力臂 '+fmt(2.5/sqrt(5))+' m'),
     '关于 O 的力矩为 2 × '+fmt(x)+' + '+fmt(y)+' = '+fmt(2*x+y)+' N·m。与作用线垂直的力臂保持不变。']
   }}
  data.supports={title:'重力线越过支点以后，哪一侧先失去接触？',param:['重心横坐标',-150,150,40,1,' mm'],presets:[['左端',-100],['居中',0],['临界',100],['越界',120]],display:x=>{
    const L=5-x/20,R=5+x/20,p=150+.82*x
    return [rect(12,87,276,23)+arrow([p,19],[p,88],gold,4)+[L,R].map((n,i)=>{
      const u=i?232:68
      return arrow([u,169],[u,169-4.5*n],n<0?red:sea,4)+label(u,205,(i?'右':'左')+' '+fmt(n)+' N',n<0?red:sea,15)
    }).join('')+say(35,'重力 10 N')+cell(53,'间距 200 mm')+
     cell(104,abs(x)>100?'出现负反力':abs(x)===100?'一侧刚好卸载':'两侧都承重',abs(x)>=100?gold:sea)+say(183,'向上为正',muted),
     '橙箭头标示重力位置。左右两支点位于 −100、100 mm。'+(abs(x)>100?'红箭头表示保持平衡所需的拉力，普通支点无法提供。':'两个支持力之和为 10 N，关于中心的合力矩为零。')]
   }}
  data.pinchAngle={title:'捏住等边三角形 · 摩擦半角恰好 30° 够吗？',param:['摩擦半角 α',0,55,30,1,'°'],presets:[['小于',20],['等于',30],['大于',40]],display:a=>{
    const c=a>30?sea:gold
    let svg=path([[35,194],[145,194-110*sqrt(3)],[255,194],[35,194]],pale,3)
    for(const dir of [1,-1]){
      const p=[145-55*dir,194-55*sqrt(3)]
      const tip=ang=>[p[0]+dir*50*cos(ang*rad),p[1]+50*sin(ang*rad)]
      svg+=line(p,tip(30+a),muted,2)+arrow(p,tip(30-a),c)+line(p,tip(30),ink,1.3,'3 4')+dot(p,ink,4)
    }
    return [svg+label(145,218,'虚线为法向 · 实线为锥边',muted,15)+say(30,'μ = '+fmt(Math.tan(rad*a)))+
     cell(48,'最高方向 '+fmt(a-30)+'°',c)+say(122,a>30?'可合成向上分力':a===30?'上边缘恰好水平':'锥中方向均朝下')+
     cell(145,a>30?'满足平面力封闭':'未达平面力封闭',c),
     '两指在同高斜边中点，内法线分别向下偏 30°。'+(a>30?'接触点连线严格位于两摩擦锥内部。':a===30?'可产生相对的水平内力，却无法合成向上的合力。':'连线在两锥外，不能形成沿连线的内力。')]
   }}
  data.pinchBudget={title:'夹持力固定 · 外加扭矩如何耗尽摩擦余量？',param:['逆时针外力矩',-.8,.8,.4,.01,' N·m'],second:['摩擦系数 μ',0,1,.6,.05,''],
    presets:[['无力矩',0,.6],['临界',.4,.6],['反向',-.4,.6],['超限',.6,.6]],display:(m,mu=.6)=>{
     const f=[4+5*m,4-5*m],upper=10*mu,left=upper-Math.max(...f)
     return [line([35,177],[264,177],muted,1.5)+f.map((v,i)=>rect(56+126*i,177-14*v,59,14*v,v>upper+1e-8?'#e6a277':'#8fcab8')+
       label(85+126*i,207,(i?'右 ':'左 ')+fmt(v)+' N')).join('')+line([32,177-14*upper],[267,177-14*upper],gold,2,'6 4')+
       label(144,23,'向上切向力 · 虚线为上限',ink,15)+cell(27,'上限 '+fmt(upper)+' N')+
       cell(75,'所需 μ ≥ '+fmt(Math.max(...f)/10))+say(150,abs(left)<1e-8?'恰好用尽':left<0?'超过容量':'尚有余量',left<0?red:sea)+say(187,'余量 '+fmt(left)+' N'),
       '两点在 x = ±0.1 m，各压紧 10 N。两侧切力之和抵消 8 N 重力，差值提供 '+fmt(.1*(f[1]-f[0]))+' N·m，抵消外力矩。只检查给定载荷。']
   }}
  data.dynamicHold={title:'两指同向加速 · 静止会滑，运动中能保持吗？',param:['向左加速度 u',-4,7,2,.05,' g'],second:['下指摩擦系数 μ',0,2,1,.1,''],
    presets:[['静止',0,1],['下界',1,1],['可行',2,1],['切力为零',3,1],['上界',5,1],['超限',6,1]],display:(u,mu=1)=>{
      const h=(3-u)/2,p=(3+u)/2,low=Math.max(-3,3-2*mu),high=3+2*mu
      const ok=p>=0&&abs(h)<=mu+1e-9,border=Math.min(p,mu-abs(h))<1e-9
      const x=v=>122+22*v,y=v=>108-22*v
      return [rect(14,22,264,166,'#edf3f0')+line([x(0),y(3.8)],[x(0),y(-3.6)],pale,1.5)+line([x(-4),y(0)],[x(7),y(0)],pale,1.5)+
       line([x(-4),y(mu)],[x(7),y(mu)],gold,1.5,'4 4')+line([x(-4),y(-mu)],[x(7),y(-mu)],gold,1.5,'4 4')+
       line([x(-4),y(3.5)],[x(7),y(-2)],muted,2)+line([x(low),y((3-low)/2)],[x(high),y((3-high)/2)],sea,6)+
       dot([x(u),y(h)],ok?sea:red,5)+label(147,18,'下指切力 / 重量',ink,14)+label(145,215,'u = −aₓ / g，从 −4 到 7',muted,15)+
       say(26,'以重量为力的单位')+cell(42,'下指切力 '+fmt(h))+cell(86,'上指推力 '+fmt(p))+
       say(157,'可行区间 ['+fmt(low)+', '+fmt(high)+']')+say(193,!ok?p<0?'上指不能拉':'下指摩擦不足':border?'边界平衡':'两点保持相容',ok?sea:red),
       '下指支持力等于重量。虚线是正负摩擦极限，绿色段还要求上指只能推。当前 H − P = '+fmt(h-p)+'，H + P = 3。只检验此接触模式，未限制执行器能力。']
   }}
 }
// Chapter 13. Fixed world axes, local wheel geometry, speed feasibility and tracking.
 {
  const blue='#225983',red='#9d3622',eps=1e-9
  const note=(y,t,c=ink)=>label(393,y,t,c,15)
  const cell=(y,t,c=sea)=>panel(286,y,214,35,t,c)
  const vec=(a,b,c,w=3)=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],t=atan2(dy,dx),l=Math.min(9,.52*hypot(dx,dy))
    const end=u=>[b[0]-l*cos(t+u),b[1]-l*sin(t+u)]
    return l<eps?'':line(a,b,c,w)+path([end(.52),b,end(-.52)],c,w)
  }
  data.bodyHeading={title:'车头朝向改变，地图速度怎样跟着转？',
    param:['航向角',-180,180,90,5,'°'],second:['车身前进速度',0,1,1,.1,' m/s'],
    presets:[['朝东',0,1],['偏北 30°',30,1],['朝北',90,1],['朝西南',-135,.7],['停车',90,0]],
    display:(deg,v=1)=>{
      const a=deg*rad,c=cos(a),s=sin(a),o=[131,108],vx=v*c,vy=v*s
      const p=(x,y)=>[131+83*x,108-83*y],b=(x,y)=>p(c*x-s*y,s*x+c*y)
      return [line([25,108],[237,108],pale,1.5)+line([131,13],[131,204],pale,1.5)+
        label(252,113,'东',muted,14)+label(151,22,'北',muted,14)+
        path([b(-.29,-.19),b(.17,-.19),b(.32,0),b(.17,.19),b(-.29,.19),b(-.29,-.19)],muted,2)+
        line(p(vx,0),p(vx,vy),gold,1.6,'4 4')+line(p(0,vy),p(vx,vy),blue,1.6,'4 4')+
        vec(o,p(vx,vy),sea,4)+dot(o,ink,3)+label(132,224,'绿色为速度 · 地图上北下南',ink,15)+
        note(26,'航向 '+deg+'° · 车身只前进')+cell(44,'向东 '+fmt(vx)+' m/s',blue)+cell(90,'向北 '+fmt(vy)+' m/s',gold)+
        note(160,'地图合速度 '+fmt(hypot(vx,vy))+' m/s')+note(194,'车身横向速度 0 m/s'),
        '车身系前进 '+fmt(v)+' m/s，地图速度 ('+fmt(vx)+', '+fmt(vy)+') m/s。'+
        (v===0?'停车时仍可定义航向，速度向量为零。':'用前进速度分别乘以航向角的余弦、正弦，得到东向和北向分量。旋转坐标轴不改变合速度大小。')]
    }}
  data.rollerSpeed={title:'轮心同样斜移，为什么滚子角会改变电机转速？',
    param:['滚子角 γ',-45,45,45,15,'°'],second:['轮侧向速度',-.2,.2,.2,.05,' m/s'],
    presets:[['负 45°',-45,.2],['全向轮',0,.2],['正 45°',45,.2],['反向横移',45,-.2],['沿轮面',0,0]],
    display:(deg,b=.2)=>{
      const t=deg*rad,s=b/cos(t),a=.30,drive=a+s*sin(t),u=drive/.05
      const p=(x,y)=>[42+400*x,112-400*y],o=p(0,0),d=p(drive,0),v=p(a,b)
      return [line([16,112],[266,112],pale,1.5)+line([42,20],[42,203],pale,1.5)+
        vec(o,d,gold,4)+vec(d,v,blue,4)+vec(o,v,sea,3)+dot(o,ink,3)+
        label(145,224,'橙色驱动 ＋ 蓝色自由滚动',ink,15)+
        note(22,'轮心前向 0.30 m/s')+cell(36,'驱动 '+fmt(drive)+' m/s',gold)+cell(82,'自由 '+fmt(s)+' m/s',blue)+
        cell(128,'轮速 '+fmt(u)+' rad/s')+note(192,'轮半径 0.05 m')+note(214,'绿色为轮心合速度',sea),
        '轮心速度 (0.3, '+fmt(b)+') m/s。自由分量 ('+fmt(-s*sin(t))+', '+fmt(b)+') m/s，'+
        '沿轮面补上 '+fmt(drive)+' m/s，电机角速度 '+fmt(u)+' rad/s。'+
        (abs(b)<eps?'此时滚子没有贡献，驱动箭头与合速度重合。':'自由分量由滚子被动转动提供。')]
    }}
  data.mecanumBudget={title:'四轮车 · 只截断超速轮还能同时无滑动吗？',
    param:['底盘逆时针角速度',-1,1,.5,.05,' rad/s'],second:['车身左向速度',-.3,.3,.2,.05,' m/s'],
    presets:[['原算例',.5,.2],['仅前进',0,0],['刚到上限',.5,0],['反向转弯',-.5,.2],['向右横移分量',.5,-.2]],
    display:(omega,vy=.2)=>{
      const k=.4*omega,vx=.3,u=[vx-k-vy,vx+k+vy,vx+k-vy,vx-k+vy].map(z=>z/.05)
      const peak=Math.max(...u.map(abs)),factor=Math.min(1,10/peak),ok=peak<=10+eps
      const limited=u.map(v=>Math.max(-10,Math.min(10,v))),gap=limited[0]+limited[1]-limited[2]-limited[3]
      const x=z=>154+5.2*z
      const rows=u.map((z,i)=>{
        const y=47+39*i
        return label(6,y+6,['左前','右前','右后','左后'][i],ink,14,'start')+
          line([x(-20),y+3],[x(20),y+3],pale,1)+line([x(0),y-3],[x(z),y-3],abs(z)>10+eps?red:muted,6)+
          line([x(0),y+7],[x(z*factor),y+7],sea,5)+dot([x(z),y-3],abs(z)>10+eps?red:muted,2)
      }).join('')
      return [label(154,20,'驱动轮速 / (rad/s)',ink,15)+rows+[-10,0,10].map(v=>
        line([x(v),28],[x(v),185],v===0?muted:gold,1.6,v===0?'':'4 4')+label(x(v),202,v,muted,14)).join('')+
        label(143,224,'上条为请求 · 下条为同比缩放',sea,14)+
        note(24,'车身前向 0.30 m/s')+cell(38,'峰值 '+fmt(peak)+' rad/s',ok?sea:gold)+
        cell(82,'统一乘 '+fmt(factor))+note(151,'逐轮截断后的相容差')+note(177,fmt(gap)+' rad/s',abs(gap)>eps?red:sea)+
        note(211,ok?'原命令可用':abs(gap)>eps?'逐轮截断不相容':'截断仍相容，方向需查',ok?sea:gold),
        '左前、右前、右后、左后请求 ('+u.map(fmt).join(', ')+') rad/s。同比缩放后 ('+u.map(v=>fmt(v*factor)).join(', ')+
        ') rad/s，三个车身分量都乘 '+fmt(factor)+'。若改为逐轮截断，前两轮之和减去后两轮之和为 '+fmt(gap)+' rad/s。'+
        (abs(gap)>eps?'四个截断值没有共同的无滑动解。':'满足轮速相容条件，仍须核对与原轨迹的速度和时间要求。')]
    }}
  data.baseTracking={title:'追赶移动目标 · 比例增益翻倍后，前半段受什么限制？',
    param:['观察时间',0,1,.5,.01,' s'],second:['比例增益',1,6,4,.5,' s⁻¹'],
    presets:[['增益 2',.5,2],['增益 4',.5,4],['刚起步',0,4],['解除限速',.25,4],['一秒后',1,4]],
    display:(t,k=4)=>{
      const e0=.1,spare=.2,es=Math.min(e0,spare/k),ts=(e0-es)/spare
      const ideal=x=>e0*exp(-k*x),actual=x=>x<ts?e0-spare*x:es*exp(-k*(x-ts))
      const e=actual(t),u=.3+k*e,v=Math.min(.5,u),busy=u>.5+eps
      const p=(x,y)=>[42+220*x,187-1450*y],curve=(f,c)=>path(Array.from({length:101},(_,i)=>p(i/100,f(i/100))),c,3)
      return [label(147,19,'落后距离 / mm',ink,15)+[0,.05,.1].map(y=>
        line(p(0,y),p(1,y),pale,1)+label(33,p(0,y)[1]+4,Math.round(1000*y),muted,13,'end')).join('')+
        [0,.5,1].map(x=>label(p(x,0)[0],205,x,muted,14)).join('')+label(151,226,'时间 / s',ink,14)+
        (ts>eps?line(p(ts,0),p(ts,.1),muted,1.5,'4 4'):'')+
        curve(ideal,gold)+curve(actual,sea)+line(p(t,0),p(t,e),blue,1.7,'3 4')+dot(p(t,e),sea,4)+
        note(22,'目标 0.30 · 上限 0.50 m/s')+cell(38,'落后 '+fmt(e*1000)+' mm')+
        cell(82,'请求 '+fmt(u)+' m/s',busy?gold:sea)+cell(126,'实现 '+fmt(v)+' m/s')+
        note(190,ts>eps?'限速持续 '+fmt(ts)+' s':'无需限速，两线重合')+note(213,'橙色为不限速预测',gold),
        '固定航向，速度前馈加比例反馈。经过 '+fmt(t)+' s，实际落后 '+fmt(e*1000)+' mm，不限速预测为 '+fmt(ideal(t)*1000)+
        ' mm。'+(busy?'当前只能以 0.2 m/s 缩小差距。':ts>eps?'限速已解除，余下偏差按指数衰减。':'起步请求未超过上限，全程按指数衰减。')]
    }}
 }
// Chapter 13. Local vehicle axes point forward and left. Positive angles turn counterclockwise.
 {
  const red='#a23b27',blue='#335e9a'
  const num=(x,d=4)=>Number(x.toFixed(d))
  const note=(y,t,c=ink,s=16)=>label(399,y,t,c,s)
  const box=(y,t,c=sea)=>panel(298,y,202,37,t,c)
  const arr=(p,q,c,w=3)=>{
    if(hypot(q[0]-p[0],q[1]-p[1])<2)return ''
    const t=atan2(q[1]-p[1],q[0]-p[0]),end=u=>[q[0]-7*cos(t+u),q[1]-7*sin(t+u)]
    return line(p,q,c,w)+path([end(.54),q,end(-.54)],c,w)
  }
  const shift=([x,y],len,t)=>[x+len*cos(t),y-len*sin(t)]
  const arcPt=(a,t,b=1)=>a?[b*sin(t*a)/a,b*2*sin(t*a/2)**2/a]:[b*t,0]
  const trail=(pt,c=sea)=>path(Array.from({length:41},(_,i)=>pt(i/40)),c,3.5)
  data.diffArc={title:'差速车 · 两轮各转一秒，轴心走到哪里？',param:['左轮速度',-4,4,2,.25,' rad/s'],second:['右轮速度',-4,4,4,.25,' rad/s'],presets:[['左转',2,4],['直行',3,3],['原地转',-2,2],['绕左轮',0,4],['倒车',-2,-4],['停下',0,0]],display:(l,r=4)=>{
    const v=.05*(l+r),w=.25*(r-l),o=[144,111],pos=t=>{
      const [x,y]=arcPt(w,t,v)
      return [o[0]+235*x,o[1]-235*y]
    }
    const p=pos(1),state=!w?v?'直线':'静止':!v?'原地转动':'有符号 R = '+fmt(v/w)+' m'
    const [x,y]=arcPt(w,1,v)
    return [label(144,18,'车头从向右开始',muted,15)+line([15,111],[274,111],pale,1.6,'5 5')+
      line([144,33],[144,190],pale,1.6,'5 5')+line([144,64],[144,158],muted,2,'3 4')+
      trail(pos)+line(shift(p,47,w+PI/2),shift(p,47,w-PI/2),ink,2.3)+
      dot(shift(p,47,w+PI/2),blue,5)+dot(shift(p,47,w-PI/2),gold,5)+
      arr(p,shift(p,26,w),red)+dot(o,muted,4)+dot(p,sea,4,sea)+
      label(53,219,'左轮',blue,15)+label(146,219,'轴心轨迹',sea,15)+label(239,219,'右轮',gold,15)+
      note(26,'轮半径 0.1 m')+note(51,'轮距 0.4 m')+box(65,'v = '+fmt(v)+' m/s')+box(110,'ω = '+fmt(w)+' rad/s',gold)+
      note(176,state,ink,15)+note(207,'末航向 '+num(w/rad,2)+'°',red),
      '轮速保持 1 s，轴心终点 ('+num(x)+', '+num(y)+') m。红箭头指车头，虚线轮轴是初始姿态。'+
      (!v&&w?'两轮等量反转，轴心不动。':!w?'轮速差为零，直接取零转角，无需求半径。':'R = v/ω 的正号表示瞬心在车身左侧，倒车时也沿用这个定义。')]
  }}
  data.ackermann={title:'汽车转向 · 两个前轮能指向同一个转动中心吗？',param:['虚拟前轮转角',-30,30,30,1,'°'],presets:[['左极限',30],['小角度',10],['直行',0],['右极限',-30]],display:deg=>{
    const t=deg*rad,k=Math.tan(t)/.6,w=.3*k,R=k?1/k:0
    const a=Math.atan(.6*k/(1-.2*k)),b=Math.atan(.6*k/(1+.2*k))
    const c=145-110*R,inFrame=k&&c>=17&&c<=273
    const wheel=(p,u,col)=>line(shift(p,-12,PI/2+u),shift(p,12,PI/2+u),col,7)
    let svg=label(145,19,'车头朝上 · 轴距 0.6 m',ink,15)+rect(118,52,54,100)+line([17,135],[273,135],muted,1.4,'5 5')+
      line([145,45],[145,153],muted,1.1,'4 4')+line([123,69],[167,69],muted,1.6)
    for(const [x,u,col] of [[123,a,blue],[167,b,gold]]){
      const end=inFrame?c:deg>0||!deg&&x<145?17:273
      svg+=line([x,69],[end,deg?69-(end-x)*Math.tan(u):69],col,1.6,'4 3')+
        wheel([x,69],u,col)+wheel([x,135],0,ink)
    }
    if(inFrame)svg+=dot([c,135],sea,5,sea)
    svg+=wheel([145,69],t,sea)+dot([145,135],ink,4)
    return [svg+label(145,184,!k?'轮轴平行':inFrame?'绿色点为瞬心':deg>0?'瞬心在图外左侧':'瞬心在图外右侧',muted,15)+
      label(145,215,'虚拟轮 '+deg+'°',sea,16)+note(30,'真实前轮转角')+
      note(65,'左轮 '+num(a/rad,2)+'°',blue,17)+note(95,'右轮 '+num(b/rad,2)+'°',gold,17)+
      box(112,k?'半径 '+num(abs(R))+' m':'直行 · 无有限瞬心')+
      note(176,'后轴速度 0.3 m/s')+note(209,'ω = '+num(w)+' rad/s',ink,16),
      '蓝、橙虚线是实际前轮的轮轴延长线。'+(k?(deg>0?'左':'右')+'前轮在内侧，转角绝对值更大。若两轮平行转过同一非零角，它们在后轴线上给出的瞬心相差 0.4 m。':'两轮都朝正前方，车身不转。')]
  }}
  data.cameraSpeed={title:'侧移 0.1 m/s · 相机离轮轴多远才够用？',param:['前伸 xᵣ',-.25,.25,.2,.01,' m'],second:['左偏 yᵣ',-.1,.1,0,.01,' m'],presets:[['前置',.2,0],['刚好限速',.05,0],['超速',.02,0],['轴线上',0,0],['偏左',.2,.05],['后置',-.2,0]],display:(x,y=0)=>{
    const w=x?.1/x:0,v=y*w,l=(v-.2*w)/.1,r=(v+.2*w)/.1
    const peak=Math.max(abs(l),abs(r)),over=peak>4+1e-9,edge=abs(peak-4)<1e-9
    const state=!x?'横向无解':over?'超出轮速':edge?'刚好限速':'可行'
    const gauge=(Y,u,name)=>{
      const col=abs(u)>4+1e-9?red:sea
      return label(143,Y-20,name+'  '+(x?fmt(u)+' rad/s':'无解'),x?col:red,16)+
        line([27,Y],[259,Y],pale,2)+line([71,Y],[215,Y],pale,8)+line([143,Y-9],[143,Y+9],ink,1.6)+
        (x?dot([143+18*Math.max(-6,Math.min(6,u)),Y],col,5,col):'')
    }
    return [label(143,22,'轮速限制 ±4 rad/s',ink,16)+gauge(83,l,'左轮')+gauge(154,r,'右轮')+
      label(71,184,'−4',muted,14)+label(143,184,'0',muted,14)+label(215,184,'4',muted,14)+
      label(143,214,'超出 ±6 时标记停在边缘',muted,14)+note(31,'车身轴上的相机目标')+note(57,'向左 0.1 m/s',blue)+
      box(73,x?'ω = '+fmt(w)+' rad/s':'xᵣ ω 恒为零',x?sea:gold)+
      box(119,x?'v = '+fmt(v)+' m/s':'无法构造输入',x?sea:gold)+note(198,state,over||!x?red:sea,18),
      !x?'轴线上的点转动时只产生纵向速度。即使取消轮速上限，目标也不可达。':
      '横向 xᵣ ω = '+fmt(x*w)+' m/s，纵向 v − yᵣ ω = '+fmt(v-y*w)+' m/s。轮半径 0.1 m，半轮距 0.2 m，所需最大轮速 '+fmt(peak)+' rad/s。'+(over?'几何上有解，执行器达不到。':'输入满足两轮限速。')]
  }}
  data.localReach={title:'局部可达 · 起点在端点还是内部？',param:['时间上限 T',0,1,.25,.01,' s'],presets:[['起始时刻',0],['很短',.05],['四分之一秒',.25],['到达窗口',.4],['等待',1]],display:t=>{
    const h=Math.min(t,.4),X=x=>146+300*x
    const row=(y,l,c,name)=>label(146,y-24,name,c,16)+line([X(-.4),y],[X(.4),y],pale,2)+
      line([X(l),y],[X(h),y],c,8)+dot([X(l),y],c,4,c)+dot([X(h),y],c,4,c)+dot([146,y],ink,4)
    return [line([146,46],[146,151],muted,1.4,'3 4')+row(60,0,gold,'单向滑台')+row(145,-h,sea,'双向滑台')+
      label(26,178,'−0.4',ink,14)+label(146,178,'0',ink,14)+label(266,178,'0.4',ink,14)+label(146,215,'位置 x / m',muted,15)+
      note(25,'速度上限 1 m/s')+box(41,'[0, '+fmt(h)+'] m',gold)+note(101,t?'起点是左端点':'仅有起点',gold)+
      box(118,'['+fmt(-h)+', '+fmt(h)+'] m')+note(179,t?'起点在内部':'仅有起点',sea)+
      note(216,t>=.4?'受空间窗口限制':'受时间限制',muted,15),
      '空心点标记起点。沿途必须留在 [−0.4, 0.4] m 内。'+(t?'两个区间都有长度，只有双向滑台可在起点两侧移动。任意正时间下都要成立，才能据此判断 STLC。':'T = 0 用于对照，STLA 和 STLC 考察任意正时间。')]
  }}
  data.bracketLoop={title:'先走再转 · 四步之后为什么没有回到原位？',param:['每次平移 h',0,.2,.1,.01,' m'],second:['中途转角 ε',-.4,.4,.1,.01,' rad'],presets:[['正文',.1,.1],['同减半',.05,.05],['右转',.1,-.1],['放大',.2,.4],['不转向',.1,0]],display:(h,e=.1)=>{
    const x=h*(1-cos(e)),y=-h*sin(e),a=[39,112],b=[39+1080*h,112],c=[39+1080*x,112-1080*y]
    const between=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
    const leg=(a,b,col)=>line(a,b,col,3)+(h>.025?arr(between(a,b,.4),between(a,b,.62),col,2.8):'')
    return [label(146,18,'向右前进 · 转向后倒退',ink,15)+line(a,[268,112],pale,1.5,'3 5')+
      line([39,25],[39,198],pale,1.5,'3 5')+leg(a,b,sea)+leg(b,c,gold)+
      arr(b,shift(b,27,e),blue,2.2)+dot(b,blue,4)+dot(a,ink,5)+dot(c,red,4,red)+
      label(146,221,'红点为终点 · 末航向 0',muted,15)+note(26,'净位移 / mm')+
      box(44,'Δx = '+num(x*1000))+box(90,'Δy = '+num(y*1000),gold)+
      note(156,'二阶近似 −h ε')+note(183,num(-1000*h*e)+' mm',blue,17)+note(216,'余差 '+num((y+h*e)*1000)+' mm',muted,15),
      '绕自身左转为正。前进后转 ε，沿新方向倒退等长，再反转 ε。'+(x||y?'横向位移取 −h sin ε，纵向余量取 h(1 − cos ε)。两参数同减半时，横向量约剩四分之一。':'没有平移或没有转向时，净位移为零。')]
  }}
  data.routeClock={title:'比较两条路线 · 少走 0.038 m 一定更快吗？',param:['原地角速度上限 Ω',.5,12,1,.01,' rad/s'],second:['换向等待',0,.5,0,.05,' s'],presets:[['原图',1,0],['接近交点',10.21,0],['越过交点',10.22,0],['快转',12,0],['等待半秒',1,.5]],display:(w,wait=0)=>{
    const d=2*cos(PI/16),ta=PI/w,tb=7*PI/(8*w),A=d+ta,B=2+tb+wait
    const delta=A-B,threshold=PI/(8*(2+wait-d)),tie=abs(delta)<1e-9
    const s=249/Math.max(A,B),bar=(y,name,len,turn,pause)=>label(149,y-13,name,ink,16)+
      rect(24,y,s*len,19,sea)+rect(24+s*len,y,s*turn,19,gold)+(pause?rect(24+s*(len+turn),y,s*pause,19,blue):'')
    return [label(149,24,'两条路线取同一时间比例',muted,15)+bar(73,'LFR · 左转、直行、右转',d,ta,0)+bar(149,'FRB · 直行、右转、倒车',2,tb,wait)+
      label(59,210,'平移',sea,15)+label(145,210,'旋转',gold,15)+label(233,210,'等待',blue,15)+note(24,'直行与倒车 1 m/s')+
      box(40,'LFR '+num(A,5)+' s')+box(86,'FRB '+num(B,5)+' s',gold)+
      note(151,tie?'两者等时':delta>0?'FRB 更快':'LFR 更快',tie?ink:delta>0?gold:sea,17)+
      note(179,'相差 '+num(abs(delta),6)+' s',ink,15)+note(212,'交点 '+num(threshold,3)+' rad/s',muted,15),
      '条形按耗时分类汇总。LFR 走 '+num(d,5)+' m、旋转 π，FRB 走 2 m、旋转 7π/8，只有后者加换向等待。Ω 低于交点时，节省旋转时间更划算。仅比较这两条候选。']
  }}
  data.odomArc={title:'里程计 · 一米路程投影到哪里？',param:['本段转角',-180,180,90,5,'°'],second:['旧航向',-180,180,0,15,'°'],presets:[['四分之一圆',90,0],['从北出发',90,90],['直行',0,0],['右转',-90,0],['半圆',180,0]],display:(deg,head=0)=>{
    const a=deg*rad,p=head*rad,world=t=>{
      const [x,y]=arcPt(a,t)
      return [x*cos(p)-y*sin(p),x*sin(p)+y*cos(p)]
    }
    const o=[143,113],pt=t=>{const [x,y]=world(t);return [143+77*x,113-77*y]}
    const [x,y]=world(1),end=pt(1)
    return [line([39,113],[255,113],pale,1.5)+line([143,23],[143,205],pale,1.5)+
      label(120,17,'北',muted,14)+label(268,118,'东',muted,14)+
      line(o,shift(o,77,p),gold,2.2,'4 4')+dot(shift(o,77,p),gold,4)+trail(pt)+
      arr(end,shift(end,14,p+a),sea,2.8)+dot(o,ink,4)+dot(end,sea,4,sea)+
      label(143,223,'橙圈为先直行 1 m 的落点',gold,14)+
      note(24,'轮缘路程 / m')+note(51,'左 '+num(1-.2*a)+'   右 '+num(1+.2*a),ink,15)+
      box(72,'Δx = '+num(x,5)+' m')+box(118,'Δy = '+num(y,5)+' m')+
      note(181,'末航向 '+(deg+head)+'°')+note(212,'弦长 '+num(hypot(x,y),5)+' m',muted,15),
      '旧航向 '+head+'°，世界系终点 ('+num(x,5)+', '+num(y,5)+') m。轮距 0.4 m，两轮平均走 1 m。'+
      (deg?'绿色曲线按恒定轮速积分。橙圈对应同样轮角总量、先直走再原地旋转的另一种运动。':'两轮等速时取 sin(a)/a 的极限 1，绿色与橙色终点重合。')]
  }}
  data.mobileTip={title:'移动操作 · 夹具保持朝向时，谁提供横向速度？',param:['关节前伸 xᵣ',-.3,.3,.2,.01,' m'],second:['臂角 θ₁',-180,180,0,5,'°'],presets:[['向前伸',.2,0],['臂向左',.2,90],['关节在轴心',0,0],['关节后置',-.2,45],['近奇异',.02,0]],display:(x,deg=0)=>{
    const t=deg*rad,omega=x?.1/x:0,a=.5*cos(t),b=.5*sin(t),o=[144,118],p=[144+136*x,118],e=shift(p,68,t)
    const base=(x+a)*omega,arm=-a*omega,wheel=2*omega
    let svg=label(144,19,'车头向右 · 臂长 0.5 m',ink,15)+rect(128,89,32,58)+line([144,89],[144,147],ink,3)+
      line(o,p,blue,6)+line(p,e,sea,5)+dot(o,ink,5,ink)+dot(p,blue,5)+dot(e,sea,4)+
      arr(e,shift(e,20,PI/2),gold)+label(144,220,'橙箭头为左向速度目标',gold,15)+
      note(25,'平面雅可比行列式')+box(40,''+num(.025*x,5),x?sea:gold)
    if(!x)return [svg+note(114,'秩 2 · 两轴重合',red,17)+note(154,'保持朝向时')+note(181,'左向速度只能为 0',red,15),
      '轮半径 0.1 m，半轮距 0.2 m。两种转动若互相抵消，工具的横向速度也同时抵消，目标 0.1 m/s 无解。']
    svg+=note(103,'左向分量 / (m/s)',muted,15)+note(130,'底盘 '+num(base),blue)+note(155,'臂 '+num(arm),sea)+
      note(184,'合计 '+fmt(base+arm),gold,17)+note(215,'ω = '+fmt(omega)+' rad/s',ink,16)
    return [svg,'按车身轴分解。纵向速度 '+num(-b*omega)+' 与 '+num(b*omega)+' m/s 抵消。关节速率 '+fmt(-omega)+' rad/s，左、右轮速 ('+fmt(-wheel)+', '+fmt(wheel)+') rad/s。'+
      (abs(wheel)>4+1e-9?'几何满秩，但若轮速上限为 4 rad/s 则超限。':'转臂角度改变速度分工，保持朝向时合成侧移仍为 0.1 m/s。')]
  }}
 }
// Appendix checks. Use right-handed active rotations and column vectors.
 {
  const note=(y,s,c=ink)=>label(399,y,s,c,16)
  const cell=(y,s,c=sea)=>panel(296,y,206,36,s,c)
  const ring=(p,r)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="none" stroke="'+pale+'" stroke-width="2"/>'
  const polar=(p,r,a)=>[p[0]+r*cos(a*rad),p[1]-r*sin(a*rad)]
  data.refMoment={title:'同一个力 · 换参考点会改变功率吗？',param:['参考点 P 的横坐标',-.2,.4,0,.01,' m'],presets:[['原点',0],['杆中心',.2],['作用点',.4]],
    display:x=>{
     const m=10*(.4-x),v=2*x,p=[102+370*x,130],o=[102,130],a=[250,130]
     return [line([15,130],[270,130],pale,3)+line(a,[250,48],sea,6)+path([[241,58],[250,48],[259,58]])+
       label(208,52,'10 N')+dot(o,ink)+dot(a,sea)+dot(p,gold,5,gold)+line(p,[p[0],130-77*v],gold,3)+
       label(142,21,'绕原点以 2 rad/s 正转',ink,15)+label(142,216,'绿为力 · 橙为 P 点速度',muted,15)+
       cell(18,'力矩 '+fmt(m)+' N·m')+cell(61,'平移功率 '+fmt(10*v)+' W')+cell(104,'转动功率 '+fmt(2*m)+' W')+note(182,'合计 '+fmt(2*m+10*v)+' W'),
       '工具沿正 y 对环境施加 10 N 的力，作用点横坐标为 0.4 m。此图只计工具输出功率。P 是随杆运动的参考点，瞬时竖直速度 '+fmt(v)+' m/s。力臂改变时，力矩乘角速度和力乘参考点速度此消彼长。']
    }}
  data.zyxChart={title:'ZYX · 偏航和滚转同增 30°，姿态还分得开吗？',param:['中间俯仰角 β',-90,90,60,1,'°'],presets:[['零俯仰',0],['临近锁定',89],['正直角',90],['负直角',-90]],
    display:b=>{
     const c=cos(b*rad),s=sin(b*rad),o=[139,117],p=[139+79*c,117+79*s]
     // Compare Ry(b) and Rz(30) Ry(b) Rx(30) via the relative quaternion scalar.
     const delta=2*Math.acos(Math.min(1,cos(15*rad)**2+sin(15*rad)**2*s))/rad
     return [ring(o,79)+line(o,[139,38],sea,6)+line(o,p,gold,3)+dot(p,gold)+dot(o,ink,4)+
       label(139,21,'第一轴与第三轴',muted,15)+label(139,220,'绿为 z · 橙为随动 x',ink,15)+
       note(35,'两轴叉积的长度')+cell(49,''+fmt(abs(c)))+note(119,'两种姿态的夹角')+cell(134,fmt(delta)+'°')+
       note(209,abs(b)===90?(b>0?'只剩外角差':'只剩外角和'):'外角可局部区分',abs(b)===90?gold:sea),
       '图中画初始外角均为零的两根轴。在同一 β 下，把外角从 (0°,0°) 改成 (30°,30°)。'+(b===90?'外角差仍为零，姿态完全相同。':b===-90?'两轴同向，外角和增加 60°。':'第一轴与第三轴仍独立。')]
    }}
  data.doubleQuat={title:'绕 z 轴旋转 · 转满一圈，哪个量回到了起点？',param:['实际转角 θ',0,720,360,5,'°'],presets:[['起点',0],['半圈',180],['一圈',360],['两圈',720]],
    display:a=>{
     const p=[80,114],q=[217,114],x=polar(p,55,a),y=polar(q,55,a/2)
     return [ring(p,55)+ring(q,55)+line(p,x)+dot(x,sea)+line(q,y,gold)+dot(y,gold)+
       label(80,33,'工具 x 轴')+label(217,33,'四元数')+label(80,198,'平面 (x, y)',muted,14)+label(217,198,'平面 (w, z)',muted,14)+
       note(35,'q = (w, 0, 0, z)')+cell(52,'w = '+fmt(cos(a*rad/2)))+cell(98,'z = '+fmt(sin(a*rad/2)))+
       note(168,a%360===0?'姿态已对齐起点':'姿态不同于起点')+note(203,a%720===0?'q 与初值相同':a===360?'q 为初值的相反数':'q 沿半角转动',gold),
       '左边转 '+a+'°，右边转 '+a/2+'°。从连续的单位四元数出发，q 和 −q 作用于刚体时给出同一个旋转。']
    }}
  data.halfTurn={title:'半角正切 · 接近半转时，为什么一个小角度差会被放大？',param:['绕 z 正转',0,180,90,1,'°'],presets:[['正直角',90],['差十度',170],['差一度',179],['半转',180]],
    display:a=>{
     const p=[142,120],x=polar(p,80,a),y=polar(p,80,a/2)
     const den=2+2*cos(a*rad)
     return [ring(p,80)+line(p,[222,120],pale,2)+line(p,x)+dot(x)+line(p,y,gold,3)+dot(y,gold,4)+
       label(142,23,'绿为转角 · 橙为半角',ink,15)+cell(20,a===180?'无有限参数':'r_z = '+fmt(Math.tan(a*rad/2)),a===180?gold:sea)+
       note(97,'1 + tr R')+cell(110,String(Number(den.toFixed(6))))+note(184,a===180?'I + R 奇异':'I + R 可逆')+
       note(213,'采用正向轴角',muted),
       '按正向叉积约定，r_z = tan(θ/2)。'+(a===180?'改用四元数 (0,0,0,1) 表示这个有效旋转。':'用 r_z 重建矩阵，第一列应为 ('+fmt(cos(a*rad))+', '+fmt(sin(a*rad))+', 0)。')]
    }}
  data.dhFrame={title:'只转最后一个关节 · 哪一个点会动？',param:['本行转角 φ',-180,180,0,5,'°'],presets:[['零位',0],['正直角',90],['反向',-90],['半转',180]],
    display:a=>{
     const p=[139,116],x=polar(p,74,a),u=.3+.1*cos(a*rad),v=.1*sin(a*rad)
     return [ring(p,74)+line([42,116],[236,116],pale,1)+line([139,33],[139,199],pale,1)+
       line(p,x)+dot(p,ink)+dot(x,sea,6,sea)+label(139,23,'从 −y 侧看 x-z 平面',ink,15)+label(139,220,'圆心为本行标架原点',muted,15)+
       note(28,'原点 (0.3, −0.2, 0) m')+note(69,'工具点坐标')+cell(83,'x = '+fmt(u)+' m')+cell(126,'y = −0.2 m')+cell(169,'z = '+fmt(v)+' m'),
       '本书的变换次序，α = 90°，a = 0.3 m，d = 0.2 m。工具点沿本行局部 x 轴偏置 0.1 m。原点不动，工具点沿圆周运动。图中横向为 x，竖直为 z。']
    }}
  data.projectCost={title:'等式约束优化 · 改变线性项，最小点往哪边移？',param:['线性项系数 c',-1.5,1.5,1,.05,''],presets:[['无偏置',0],['正偏置',1],['负偏置',-1],['越过截距',1.5]],
    display:c=>{
     const x=(1-c)/2,y=1-x,l=-y,q=(u,v)=>[151+72*u,137-72*v],t=q(x,y),h=q(-c,0)
     return [line(q(-1.7,0),q(1.75,0),pale,1)+line(q(0,-.7),q(0,1.5),pale,1)+line(q(-.5,1.5),q(1.6,-.6),sea,3)+
       line(h,t,gold,2,'4 4')+dot(h,gold,5)+dot(t,sea,5,sea)+label(144,22,'可行直线 x + y = 1',ink,15)+
       label(144,218,'橙为无约束点 · 绿为投影',muted,15)+note(29,'目标 (x² + y²)/2 + cx')+cell(49,'x = '+fmt(x))+cell(91,'y = '+fmt(y))+
       cell(133,'λ = '+fmt(l),gold)+note(202,'两条驻点方程均满足'),
       '沿直线代入 y = 1−x，导数为 2x−1+c。最小点 ('+fmt(x)+', '+fmt(y)+') 满足 x+c+λ = y+λ = 0。乘子按加上 λ(x+y−1) 定义。']
    }}
 }
 // Murray, Li & Sastry: planar experiments. Screen y is reversed.
 {
  const row=(y,t,c=sea)=>panel(290,y,214,36,t,c),head=t=>label(397,31,t)
  const polar=(p,r,t)=>[p[0]+r*cos(t),p[1]-r*sin(t)]
  const point=p=>'('+p.map(fmt).join(', ')+')'
  data.pinOffset={title:'100 mm 悬臂的侧向误差 · 局部截面放大示意',param:['偏转角',0,.15,.1,.005,'°'],second:['径向间隙',.05,.2,.1,.01,' mm'],presets:[['居中',0,.1],['偏转',.1,.1]],display:(t,g)=>{
    const e=100*sin(t*rad),d=g-e,x=90+420*e
    return [line([22,115],[265,115],pale,2)+dot([90,115],sea,30+420*g)+dot([x,115],d<0?gold:sea,30,'#dee9e7')+line([90,115],[x,115],gold)+dot([90,115],ink,2)+label(140,216,'孔中心与销中心')+head('横向位移 L sin θ')+row(48,fmt(e)+' mm')+row(98,'余量 '+fmt(d)+' mm',d<0?gold:sea)+row(148,d<0?'干涉':'截面可容纳',d<0?gold:sea),'偏心 '+fmt(e)+' mm。'+(d<0?'中心错位已超过半径差。':'这里只检查平行销的截面，仍需排查倾斜和变形。')]
  }}
  data.tipLoad={title:'左右两指分担 8 N 重力 · 触点间距 0.1 m',param:['外力矩（逆时针为正）',-.3,.3,.1,.01,' N·m'],second:['摩擦系数',.2,.8,.5,.05,''],presets:[['平分',0,.5],['极限',.1,.5],['打滑',.2,.5]],display:(m,mu)=>{
    const l=4+10*m,r=4-10*m,cap=10*mu,sp=cap-Math.max(l,r)
    const bar=(x,v)=>rect(x-23,188-v*20,46,v*20,v>cap?gold:sea)+label(x,211,v+' N')
    return [bar(81,fmt(l))+bar(202,fmt(r))+line([29,188-cap*20],[253,188-cap*20],ink,2,'5 4')+label(140,18,'左指                 右指')+head('每指正压力 10 N')+row(49,'容量 '+fmt(cap)+' N')+row(99,'余量 '+fmt(sp)+' N',sp<0?gold:sea)+row(149,sp< -1e-8?'超出静摩擦界':abs(sp)<1e-8?'临界平衡':'尚有余量',sp<1e-8?gold:sea),'左 '+fmt(l)+' N，右 '+fmt(r)+' N。虚线为单指容量。改变外矩看哪一指先达到极限。']
  }}
  data.elbowPairs={title:'两根 0.3 m 连杆 · 末端位置和朝向',param:['肩角',0,90,0,5,'°'],second:['相对肘角',-90,90,90,5,'°'],presets:[['肘在右',0,90],['肘在上',90,-90],['伸直',0,0]],display:(a,b)=>{
    const o=[61,137],p=polar(o,55,a*rad),q=polar(p,55,(a+b)*rad),xy=[(q[0]-61)*.3/55,(137-q[1])*.3/55]
    return [line(o,[183,137],pale,2)+line(o,[61,20],pale,2)+line(o,p)+line(p,q,gold)+dot(o)+dot(p)+dot(q,gold)+dot([116,82],ink,10,'none')+head('工具点 / m')+row(51,point(xy))+row(101,'朝向 '+(a+b)+'°',gold)+row(151,'距目标 '+fmt(hypot(xy[0]-.3,xy[1]-.3))+' m'),'工具点 '+point(xy)+' m。黑圈为目标，橙色连杆决定工具朝向。切换两个肘位比较。']
  }}
  data.sideStep={title:'原地转向、前进、回正、倒车 · 地图坐标',param:['转角',-60,60,30,5,'°'],second:['单程',.05,.2,.2,.01,' m'],display:(a,s)=>{
    const o=[109,116],p=polar(o,520*s,a*rad),q=[p[0]-520*s,p[1]],dx=s*(cos(a*rad)-1),dy=s*sin(a*rad)
    return [line([30,116],[260,116],pale,2)+line(o,p)+line(p,q,gold)+dot(o)+dot(q,gold)+label(153,213,'绿线前进 · 橙线倒车')+head('车头朝向已恢复')+row(47,'纵向 '+fmt(dx)+' m')+row(97,'横向 '+fmt(dy)+' m',gold)+row(147,'合位移 '+fmt(hypot(dx,dy))+' m'),'侧移 '+fmt(dy)+' m。还有纵向变化 '+fmt(dx)+' m。模型允许原地转向，不能直接用于普通前轮转向车。']
  }}
  data.turnPoint={title:'相同的转台姿态 · 改变角速度与施力半径',param:['角速度',-4,4,3,.25,' rad/s'],second:['半径',0,.3,.2,.01,' m'],display:(w,r)=>{
    const o=[102,116],p=[102+r*350,116],v=w*r
    return [dot(o,muted,89)+line(o,p)+line(p,[p[0],116-v*79],gold)+dot(o)+dot(p,gold)+head('沿世界 +y 施力 10 N')+row(48,'速度 '+fmt(v)+' m/s')+row(98,'力矩 '+fmt(10*r)+' N·m')+row(148,'功率 '+fmt(10*v)+' W',gold),'功率 '+fmt(10*v)+' W。橙线是速度，正值向上。反转后外力吸收能量。']
  }}
  data.rmHalfAngle={title:'绕 z 轴旋转 · 工具方向与单位四元数',param:['物理转角',0,720,360,1,'°'],presets:[['起点',0],['半圈',180],['一圈',360],['两圈',720]],display:t=>{
    const ray=(x,a,c)=>dot([x,112],pale,53)+line([x,112],polar([x,112],53,a),c)+dot(polar([x,112],53,a),c)
    return [ray(72,t*rad,sea)+ray(211,t*rad/2,gold)+label(72,196,'工具 x 轴')+label(211,196,'半角')+head('标量在前 · qₓ = qᵧ = 0')+row(49,'q₀ = '+fmt(cos(t*rad/2)))+row(99,'q_z = '+fmt(sin(t*rad/2)),gold)+row(149,'方向角 '+t%360+'°'),'半角 '+t/2+'°。比较 0°、360°、720° 的工具方向和四元数符号。']
  }}
  data.cameraFrame={title:'相机坐标到世界坐标 · 方向与点',param:['相机朝向',-180,180,90,5,'°'],second:['沿相机 x 轴距离',0,.2,.1,.01,' m'],display:(t,r)=>{
    const o=[24,193],p=[138,117],q=polar(p,r*380,t*rad),x=r*cos(t*rad),y=r*sin(t*rad)
    return [line(o,[253,193],pale,2)+line(o,[24,18],pale,2)+line(o,p,muted,3,'4 5')+line(p,q,gold)+dot(o)+dot(p)+dot(q,gold)+head('世界坐标 / m')+row(46,'相机 (0.3, 0.2)')+row(96,'相对 '+point([x,y]),gold)+row(146,'目标 '+point([.3+x,.2+y])),'世界点 '+point([.3+x,.2+y])+' m。只转换位移时取橙线，转换点时还需加上虚线。']
  }}
  data.screwFeed={title:'螺旋的侧投影 · 绕轴角与进给量',param:['转角',0,720,360,5,'°'],second:['单位弧度进给',-3,3,3,.25,' mm/rad'],display:(t,h)=>{
    const pts=Array.from({length:145},(_,i)=>[140+3*h*t*rad*i/144,115-60*cos(t*rad*i/144)])
    return [line([17,115],[263,115],pale,2)+path(pts)+dot(pts[0])+dot(pts.at(-1),gold)+head('轴向进给 hθ')+row(50,fmt(h*t*rad)+' mm')+row(100,'每圈 '+fmt(2*PI*h)+' mm')+row(150,'转数 '+fmt(t/360),gold),'轴向推进 '+fmt(h*t*rad)+' mm。横向为轴线方向，纵向只显示径向运动的一个投影。']
  }}
  data.chordSpeed={title:'转台两帧间的弦与弧 · 角速度 3 rad/s',param:['采样间隔',.01,2.1,.5,.01,' s'],display:t=>{
    const o=[141,115],arc=Array.from({length:101},(_,i)=>polar(o,91,3*t*i/100)),v=.4*abs(sin(1.5*t))/t
    return [dot(o,pale,91)+path(arc)+line(arc[0],arc.at(-1),gold)+dot(arc[0])+dot(arc.at(-1),gold)+head('半径 0.2 m')+row(47,'弦长 '+fmt(t*v)+' m',gold)+row(97,'差分模 '+fmt(v)+' m/s',gold)+row(147,'速率 0.6 m/s'),'差分模 '+fmt(v)+' m/s。绿弧是实际路径，橙线是净位移。间隔接近一圈时会严重低估速率。']
  }}
  data.shiftMoment={title:'移动取矩点 · 角速度 3 rad/s，切向力 10 N',param:['取矩点横坐标',0,.2,.08,.01,' m'],second:['自由力偶',-1,1,0,.1,' N·m'],presets:[['轴心',0,0],['中间',.08,0],['作用点',.2,0],['加力偶',.2,-.5]],display:(q,c)=>{
    const m=(.2-q)*10+c,v=3*q,x=31+1000*q
    return [line([31,148],[231,148])+line([231,148],[231,44],gold)+line([x,148],[x,148-135*v],ink)+dot([31,148])+dot([x,148],ink)+dot([231,148],gold)+label(137,191,'轴心         参考点         力')+head('矩 '+fmt(m)+' N·m')+row(47,'力项 '+fmt(10*v)+' W')+row(97,'矩项 '+fmt(3*m)+' W',gold)+row(147,'总计 '+fmt(10*v+3*m)+' W'),'总功率 '+fmt(10*v+3*m)+' W。取矩点速度 '+fmt(v)+' m/s。移动取矩点只改变分配，自由力偶会改变总功率。']
  }}
  data.endTwist={title:'练习 2.16 · 肩角 0°，肘角 90°，长度 0.3 与 0.2 m',param:['肩角速度',-1,1,1,.1,' rad/s'],second:['相对肘角速度',-1,1,-.5,.1,' rad/s'],display:(a,b)=>{
    const o=[45,170],p=[165,170],q=[165,90],x=-.2*(a+b),y=.3*a
    return [line(o,p)+line(p,q)+dot(o)+dot(p)+line(q,[165+200*x,90-200*y],gold)+dot(q,gold)+label(136,210,'橙线为末端点速度')+head('线速度 / m/s')+row(48,'末端 '+point([x,y]),gold)+row(98,'空间 '+point([0,-.3*b]))+row(148,'本体 '+point([y,-x])),'世界点速度 '+point([x,y])+' m/s。总角速度 '+fmt(a+b)+' rad/s。令两关节等速反向，观察纯平移。']
  }}
 }
 // Position tasks use metres, world x to the right, world y upward.
 {
  const pt=(x,y)=>[143+190*x,115-190*y],pair=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
  const row=(y,t,c=sea)=>panel(290,y,214,36,t,c),head=t=>label(397,31,t)
  const axes=line([8,115],[278,115],pale,1)+line([143,6],[143,224],pale,1)
  const wrist=(u,v)=>{
   const x=.4*cos(u),y=.4*sin(u),p=x+.2*cos(u+v),q=y+.2*sin(u+v)
   return [axes+line(pt(0,0),pt(x,y))+line(pt(x,y),pt(p,q),gold)+dot(pt(0,0))+dot(pt(x,y))+dot(pt(p,q),gold),p,q]
  }
  const target=['尖端半径',.1,.7,.55,.01,' m']
  data.rmTarget={title:'固定尖端 · 转动工具，反求腕心',param:target,second:['工具方向',0,180,180,5,'°'],presets:[['向外',.55,0],['向内',.55,180],['外边界',.7,0]],display:(r,t)=>{
   const p=[38+285*r,115],x=r-.1*cos(t*rad),y=-.1*sin(t*rad),a=[38+285*x,115-285*y],h=hypot(x,y),ok=h>=.2-1e-9&&h<=.6+1e-9
   return [line([38,115],[267,115],pale)+line([95,115],[209,115],sea,8)+dot([38,115])+dot(p,pale,28,'none')+line(a,p,gold)+dot(a,ink)+dot(p,gold)+label(143,50,'黑点腕心 · 橙点尖端')+label(143,205,'绿线为可达半径区间')+head('所需腕心半径')+row(48,fmt(h)+' m')+row(98,ok?'此方向可达':'腕心越界',ok?sea:gold)+row(148,'允许 0.2～0.6 m'),'腕心半径 '+fmt(h)+' m。工具长 0.1 m，尖端位于正 x 轴。'+(ok?'可继续求肩肘角。':'先换工具朝向或改变尖端位置。')]
  }}
  data.rmFK={title:'把肘的相对角换成第二杆的绝对角',param:['肩角',-180,180,0,5,'°'],second:['肘角',-180,180,90,5,'°'],presets:[['两杆向上',90,0],['完全折叠',90,180],['直角',0,90]],display:(a,b)=>{
   const [,x,y]=wrist(a*rad,b*rad),p=[144+164*x,115-164*y],e=[144+65.6*cos(a*rad),115-65.6*sin(a*rad)]
   return [axes+line([144,115],e)+line(e,p,gold)+dot([144,115])+dot(e)+dot(p,gold)+head('腕心位置 / m')+row(48,pair(x,y))+row(98,'第二杆 '+(a+b)+'°',gold)+row(148,'半径 '+fmt(hypot(x,y))+' m'),'腕心 '+pair(x,y)+' m。锁定肘角再转肩，观察半径是否改变。']
  }}
  data.rmRing={title:'腕心圆环与全部所需方向 · 俯视图',param:target,presets:[['内侧',.2],['全方向',.4],['外侧',.55]],display:r=>{
   const all=r>=.3&&r<=.5,p=[130+140*r,115]
   return [dot([130,115],sea,84,'#deeee9')+dot([130,115],sea,28)+dot([130,115],ink,3)+dot(p,gold,14,'none')+dot(p,gold,3)+head('所需腕心半径 / m')+row(48,fmt(r-.1)+' ～ '+fmt(r+.1))+row(98,all?'任意方向':'部分方向',all?sea:gold)+row(148,'工具长 0.1 m'),'所需范围 '+fmt(r-.1)+' 至 '+fmt(r+.1)+' m。橙圈完整落在绿色圆环内，才支持所有平面朝向。']
  }}
  data.rmIK={title:'固定腕心高度 0.2 m · 同一点的两条解支',param:['腕心 x',0,.6,.4,.01,' m'],second:['肘形编号',1,2,1,1,''],presets:[['正肘',.4,1],['负肘',.4,2],['越界',.6,1]],display:(x,k)=>{
   const c=(x*x-.16)/.16
   if(c>1+1e-10)return [axes+dot(pt(x,.2),gold)+head('超出两杆总长')+row(75,'半径 '+fmt(hypot(x,.2))+' m',gold),'腕心过远，不能将余弦直接截成 1。']
   const v=(k===1?1:-1)*Math.acos(Math.min(1,Math.max(-1,c))),u=atan2(.2,x)-atan2(.2*sin(v),.4+.2*cos(v))
   const [svg,p,q]=wrist(u,v)
   return [svg+head('肩角与相对肘角')+row(48,'肩 '+fmt(u/rad)+'°')+row(98,'肘 '+fmt(v/rad)+'°',gold)+row(148,'方向 '+fmt((u+v)/rad)+'°'),'代回腕心 '+pair(p,q)+' m。切换肘形观察关节位置和第二杆朝向。']
  }}
  data.rmLoad={title:'肩 0°，肘 90° · 改变腕心外力的两个分量',param:['向右力',-10,10,3,1,' N'],second:['向上力',-10,10,4,1,' N'],presets:[['竖直',0,10],['水平',10,0],['组合',3,4]],display:(x,y)=>{
   const m=.4*y-.2*x,n=-.2*x
   return [line([25,177],[155,177])+line([155,177],[155,112])+line([155,112],[155+9*x,112-9*y],gold,6)+dot([25,177])+dot([155,177])+dot([155,112],gold)+head('外力矩 / N·m')+row(48,'肩 '+fmt(m))+row(98,'肘 '+fmt(n),gold)+row(148,'功率 '+fmt(m-.5*n)+' W'),'功率 '+fmt(m-.5*n)+' W。关节速率固定为 1 与 −0.5 rad/s。橙线为施加给机器人的力。']
  }}
  data.rmNear={title:'肩角为零，腕心目标向右 0.01 m/s',param:['相对肘角',0,90,1,1,'°'],presets:[['弯曲',90],['接近伸直',1],['伸直',0]],display:t=>{
   const [svg]=wrist(0,t*rad),u=t?.025*cos(t*rad)/sin(t*rad):0,v=t?-.05/sin(t*rad)-u:0
   return [svg+head('所需角速度 / rad/s')+(t?row(48,'肩 '+fmt(u))+row(98,'肘 '+fmt(v),gold):row(75,'水平速度不可达',gold))+row(148,'行列式 '+fmt(.08*sin(t*rad))),t?'肘速 '+fmt(v)+' rad/s。检查水平和竖直两个速度方程，角度越小所需速率越大。':'完全伸直，瞬时只能竖直运动。']
  }}
  data.rmEllipse={title:'单位关节速度圆的像 · 肩角为零',param:['肘角',0,180,90,1,'°'],display:t=>{
    const c=.2*cos(t*rad),s=.2*sin(t*rad),h=.24+.8*c,d=.4*s
    const major=sqrt((h+sqrt(Math.max(0,h*h-4*d*d)))/2),minor=d/major
    const curve=Array.from({length:181},(_,k)=>{
      const a=cos(k*2*rad),b=sin(k*2*rad)
      return [143-152*s*(a+b),115-152*(.4*a+c*(a+b))]
    })
    return [axes+path(curve)+head('速度半轴 / m/s')+row(48,'最长 '+fmt(major))+row(98,'最短 '+fmt(minor),gold)+row(148,'逆条件数 '+fmt(minor/major)),'最短半轴 '+fmt(minor)+' m/s。横轴为水平速度，纵轴为竖直速度。退化的线段表示只剩一个独立方向。']
  }}
  data.rmNull={title:'三轴平面臂 · 尖端能否瞬时静止',param:['肩速',-.3,.3,.1,.01,' rad/s'],second:['腕速',-1.2,1.2,-.4,.1,' rad/s'],presets:[['只抵消前两角',.1,0],['位置不变',.1,-.4],['反向',-.2,.8]],display:(a,b)=>{
    const v=.4*a+.1*b
    return [line([23,158],[155,158])+line([155,158],[155,92])+line([155,92],[188,92])+line([188,92],[188,92-340*v],gold,6)+dot([23,158])+dot([155,158])+dot([155,92])+dot([188,92],gold)+head('肘速自动取肩速反号')+row(48,'水平 0 m/s')+row(98,'竖直 '+fmt(v)+' m/s',gold)+row(148,'角速 '+fmt(b)+' rad/s'),'竖直速度 '+fmt(v)+' m/s。调整腕速使橙线消失，观察工具角速度。']
  }}
  data.rmLink={title:'四杆闭合 · 两圆交点与装配分支',param:['左输入角',0,95,0,.01,'°'],second:['分支',1,2,1,1,''],presets:[['上支',0,1],['下支',0,2],['近外切',80.4,1],['不能闭合',90,1]],display:(a,k)=>{
    const x=.2*cos(a*rad),y=.2*sin(a*rad),d=hypot(.6-x,y),h2=.09-d*d/4
    const f=(x,y)=>[42+285*x,132-285*y],A=f(x,y),D=f(.6,0),O=f(0,0)
    let svg=line(O,D,pale)+line(O,A)+line(A,D,muted,2,'5 4')+dot(A)+dot(D)+dot(O)
    if(h2>=0){
     const z=(k===1?1:-1)*sqrt(h2)/d,B=f((.6+x)/2+z*y,y/2+z*(.6-x))
     svg+=line(A,B,gold)+line(B,D)+dot(B,gold)
    }
    return [svg+head('两根待闭合杆各 0.3 m')+row(48,'间距 '+fmt(d)+' m')+row(98,h2<0?'无装配解':'分支 '+k,gold)+row(148,'余量 '+fmt(.6-d)+' m'),'中心距 '+fmt(d)+' m。'+(h2<0?'两端相距超过两杆总长。':'虚线为圆心连线，交点离线 '+fmt(sqrt(h2))+' m。')]
  }}
  data.rmLeg={title:'平台侧视 · 比较左右两根竖直腿的伸缩率',param:['平台升速',-.04,.04,.01,.005,' m/s'],second:['绕正 y 角速',-.2,.2,.1,.01,' rad/s'],presets:[['右腿静止',.02,.1],['纯转动',0,.1],['纯平移',.02,0]],display:(v,w)=>{
   const l=v+.2*w,r=v-.2*w
   return [line([33,188],[252,188],pale)+line([65,188],[65,95])+line([220,188],[220,95])+line([65,95],[220,95],ink)+line([65,95],[65,95-910*l],gold,6)+line([220,95],[220,95-910*r],gold,6)+dot([65,95])+dot([220,95])+label(140,217,'左 −0.2 m          右 +0.2 m')+head('伸缩率 / m/s')+row(48,'左 '+fmt(l))+row(98,'右 '+fmt(r),gold)+row(148,'均值 '+fmt(v)),'右腿 '+fmt(r)+' m/s。对称两腿的平均速率为平台升速，差值反映绕 y 的转动。']
  }}
 }
 // Manipulation: horizontal two-link dynamics and tracking examples.
 {
  const row=(y,t,c=sea)=>panel(290,y,214,36,t,c),head=t=>label(397,31,t)
  const pair=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
  const bars=(a,b,k,u,v)=>line([28,106],[259,106],pale,2)+rect(55,106-Math.max(0,a*k),64,abs(a*k),sea)+rect(163,106-Math.max(0,b*k),64,abs(b*k),gold)+label(87,219,u)+label(195,219,v)
  const points=fn=>Array.from({length:101},(_,i)=>fn(i/100))
  data.rmTime={title:'同一路径改变用时 · 锁肘伸直，惯量 0.36 kg·m²',param:['用时 / 原用时',.5,2,1,.05,' 倍'],presets:[['加快一倍',.5],['原速',1],['用时加倍',2]],display:k=>{
   const value=.72/(k*k)
   return [bars(.72,value,32,'原需求','新需求')+head('所需肩力矩')+row(45,fmt(value)+' N·m',gold)+row(96,'加速度 '+fmt(2/k/k)+' rad/s²')+row(147,'倍数 '+fmt(1/k/k)),'需要 '+fmt(value)+' N·m。按相同路径位置比较，水平无摩擦，起始加速度基准为 2 rad/s²。']
  }}
  data.rmSwing={title:'竖直杆摆 · 角度从最低点量起',param:['摆角',-180,180,30,1,'°'],display:t=>{
    const u=t*rad,p=[142+92*sin(u),113+92*cos(u)],q=[142+46*sin(u),113+46*cos(u)],m=3.924*sin(u)
    return [line([142,15],[142,212],pale,2,'4 5')+line([142,113],p)+dot([142,113])+dot(p)+line(q,[q[0],q[1]+55],gold,5)+dot(q,gold)+head('保持力矩')+row(48,fmt(m)+' N·m')+row(98,'势能 '+fmt(3.924*(1-cos(u)))+' J')+row(148,'力臂 '+fmt(.2*sin(u))+' m',gold),'保持力矩 '+fmt(m)+' N·m。正值为逆时针，橙线表示质心处向下的重力。比较 0° 与 180° 的势能。']
  }}
  data.rmInertia={title:'保持肘角 · 零速起动，肩加速度 2 rad/s²',param:['相对肘角',0,180,90,1,'°'],display:t=>{
   const c=cos(t*rad),m=.28+.08*c,d=.04/3+.04*c,q=[174+63*c,143-63*sin(t*rad)]
   return [line([48,143],[174,143])+line([174,143],q,gold)+dot([48,143])+dot([174,143])+dot(q,gold)+label(145,206,'水平面 · 无重力矩')+head('所需力矩 / N·m')+row(46,'肩 '+fmt(2*m))+row(96,'肘 '+fmt(2*d),gold)+row(146,'耦合项 '+fmt(d)),'肘力矩 '+fmt(2*d)+' N·m。橙色杆的相对角加速度为零。折叠时耦合项可以改变符号。']
  }}
  data.rmCoriolis={title:'直角姿态 · 两轴角加速度均为零',param:['肘速',-2,1,-.5,.05,' rad/s'],second:['肩速',-1,1,1,.1,' rad/s'],display:(b,a)=>{
   const x=-.04*b*(2*a+b),y=.04*a*a
   return [bars(x,y,260,'肩力矩','肘力矩')+head('速度项 / N·m')+row(46,'肩 '+fmt(x))+row(96,'肘 '+fmt(y),gold)+row(146,'合功率 '+fmt(a*x+b*y)+' W'),'合功率 '+fmt(a*x+b*y)+' W。肘速调为零，看肘力矩是否消失。']
  }}
  data.rmDecay={title:'比较误差减半时间 · 相同正初值',param:['初值',.05,1,.1,.05,''],display:a=>{
    const t=1.5/(a*a),h=Math.log(2)/2
    return [line([30,20],[30,186],pale,2)+line([30,186],[265,186],pale,2)+line([30,106],[265,106],muted,1,'4 4')+path(points(u=>[30+230*u,186-160/sqrt(1+2*a*a*4*u)]))+path(points(u=>[30+230*u,186-160*exp(-8*u)]),gold)+label(144,214,'0        时间        4')+head('减半所需时间')+row(46,'三次衰减 '+fmt(t))+row(96,'指数衰减 '+fmt(h),gold)+row(146,'初值 '+fmt(a)),'三次模型减半需 '+fmt(t)+' 个时间单位。纵轴按初值归一化，虚线为一半，横轴只画前 4 个单位。']
  }}
  data.rmCross={title:'阻尼振子 · 同一状态的两个函数导数',param:['位移',-1,1,1,.05,''],second:['速度',-1,1,0,.05,''],display:(x,y)=>{
    const e=-2*y*y,d=-1.5*y*y-x*y-x*x
    return [line([26,113],[258,113],pale,2)+line([142,14],[142,212],pale,2)+path(points(t=>{const a=2*PI*t;return [142+62*cos(a),113-62*sqrt(2)*sin(a)]}))+path(points(t=>{const a=2*PI*t;return [142+62*sqrt(8/7)*cos(a),113-62*(sqrt(2)*sin(a)-.5*sqrt(8/7)*cos(a))]}),gold)+dot([142+62*x,113-62*y],ink)+head('横轴位置 · 纵轴速度')+row(46,'自然能量导数 '+fmt(e))+row(96,'倾斜函数导数 '+fmt(d),gold)+row(146,'位置 '+fmt(x)),'自然导数 '+fmt(e)+'，倾斜函数导数 '+fmt(d)+'。曲线分别是 E 和 V 等于 1 的等值线，黑点为当前状态。']
  }}
  data.rmTorque={title:'计算力矩法 · 惯量 0.36，参考加速度 2 rad/s²',param:['期望减实际角度',-.1,.1,.05,.005,' rad'],second:['力矩上限',.4,1.4,.9,.01,' N·m'],presets:[['未触限',.05,1.2],['触限',.05,.9],['无偏差',0,.9]],display:(e,l)=>{
   const m=.36*(2+16*e),z=Math.min(l,m)
   return [bars(m,z,70,'请求','可用')+line([30,106-70*l],[254,106-70*l],ink,2,'4 4')+head('速度误差为零')+row(46,'请求 '+fmt(m)+' N·m')+row(96,'输出 '+fmt(z)+' N·m',gold)+row(146,'加速度 '+fmt(z/.36)+' rad/s²'),'误差加速度 '+fmt(2-z/.36)+' rad/s²。虚线为上限。'+(m>l?'理想力矩被截断。':'当前命令在限幅内。')]
  }}
  data.rmArc={title:'肩关节匀速转动与工具直线插值 · 对照中间点',param:['行程进度',0,100,50,1,'%'],display:x=>{
    const t=x/100,v=PI*t/2,q=[.6*cos(v),.6*sin(v)],p=[.6*(1-t),.6*t],xy=([u,w])=>[42+278*u,196-278*w]
    return [path(points(s=>xy([.6*cos(PI*s/2),.6*sin(PI*s/2)])))+line(xy([0,.6]),xy([.6,0]),gold)+line(xy(p),xy(q),muted,2)+dot(xy(p),gold)+dot(xy(q))+head('工具点 / m')+row(46,pair(...q))+row(96,pair(...p),gold)+row(146,'偏差 '+fmt(hypot(p[0]-q[0],p[1]-q[1]))+' m'),'肩角 '+fmt(90*t)+'°。绿弧为肘伸直时只转肩的路径，橙线为相同端点的直线。']
  }}
  data.rmSlot={title:'竖直槽 · 同时调节压壁力与沿槽速度',param:['向右压力',0,20,10,.5,' N'],second:['向上槽速',-.1,.1,.04,.01,' m/s'],display:(f,v)=>{
   const m=-.2*f,a=2.5*v
   return [rect(153,18,14,192)+line([34,185],[160,185])+line([160,185],[160,110])+line([160,110],[160+f*5,110],gold,6)+line([160,110],[160,110-740*v],ink,4)+dot([34,185])+dot([160,185])+dot([160,110],gold)+head('角速率 / rad/s')+row(46,pair(a,-a))+row(96,'各轴 '+fmt(m)+' N·m',gold)+row(146,'合计 '+fmt(m*a-m*a)+' W'),'法向力矩的肩功率 '+fmt(m*a)+' W，肘功率 '+fmt(-m*a)+' W。理想导槽中两项相消。']
  }}
  data.rmAudit={title:'同一运动 · 改变环境对腕心的力',param:['外力 x',-5,5,3,.5,' N'],second:['外力 y',-5,5,4,.5,' N'],presets:[['无载',0,0],['助力',3,4],['反向',-3,-4]],display:(x,y)=>{
    const a=.59-.4*y+.2*x,b=.04+(.08/3)+.2*x,env=-.1*x+.4*y,motor=a-.5*b
    return [bars(motor,env,28,'电机','环境')+head('两轴电机力矩 / N·m')+row(46,pair(a,b))+row(96,'电机 '+fmt(motor)+' W')+row(146,'环境 '+fmt(env)+' W',gold),'总输入 '+fmt(motor+env)+' W。改变环境力，观察电机如何补偿，运动和动能增率保持不变。']
  }}
 }
 // Grasp experiments. Forces act on the object, positive moment is counterclockwise.
 {
  const row=(y,t,c=sea)=>panel(290,y,214,36,t,c),head=t=>label(397,31,t)
  const box=rect(78,68,124,107)+line([68,121],[214,121],muted,2,'3 4')+dot([140,121],ink,3)
  const at=(v,w)=>box+line([78,121],[78,121-v],gold,6)+line([202,121],[202,121-w],sea,6)+dot([78,121],gold)+dot([202,121])+label(140,210,'左指                 右指')
  data.rmHold={title:'两指托住 8 N · 摩擦系数 0.5',param:['单侧压力',6,16,10,.5,' N'],second:['逆时针外矩',0,.3,.08,.01,' N·m'],presets:[['可托住',10,.08],['超限',10,.12],['增加压力',12,.12]],display:(n,m)=>{
   const l=4+10*m,r=4-10*m,d=.5*n-l
   return [at(14*l,14*r)+head('所需切力 / N')+row(45,'左 '+fmt(l),gold)+row(96,'右 '+fmt(r))+row(147,'最小余量 '+fmt(d)+' N',d<0?gold:sea),'最小余量 '+fmt(d)+' N。'+(d<0?'左侧切力超过摩擦容量。':d===0?'左侧达到静摩擦界。':'两侧均有静摩擦余量。')]
  }}
  data.rmCone={title:'两项切力要合成后再与摩擦圆比较',param:['切向 x',-6,6,3,.25,' N'],second:['切向 y',-6,6,4,.25,' N'],presets:[['临界',3,4],['越界',4,4],['内部',2,2]],display:(x,y)=>{
   const v=hypot(x,y),p=[138+16*x,115-16*y]
   return [dot([138,115],sea,80,'#deeee9')+line([24,115],[252,115],pale,2)+line([138,9],[138,221],pale,2)+line([138,115],p,gold)+dot(p,gold)+head('法向 10 N · μ = 0.5')+row(45,'切力 '+fmt(v)+' N')+row(96,'余量 '+fmt(5-v)+' N',v>5?gold:sea)+row(147,v===5?'临界':v>5?'超出摩擦圆':'可行',v>=5?gold:sea),'切力合量 '+fmt(v)+' N。绿色圆盘表示法向力固定时的切力截面。']
  }}
  data.rmGrasp={title:'共同预紧和差动切力 · 半宽 50 mm',param:['每指预紧',6,16,10,.5,' N'],second:['左侧额外切力',-2,2,.8,.1,' N'],display:(n,t)=>{
   const extra=.5*n-4-abs(t)
   return [at(15*(4+t),15*(4-t))+line([78-3*n,121],[76,121],ink,5)+line([204,121],[202+3*n,121],ink,5)+head('盒心扳手')+row(45,'合力 (0, 8) N')+row(96,'矩 '+fmt(-.1*t)+' N·m',gold)+row(147,'余量 '+fmt(extra)+' N',extra<0?gold:sea),'接触合矩 '+fmt(-.1*t)+' N·m。两指预紧共同变化只影响摩擦余量。负余量表示所画的力组合不可实现。']
  }}
  data.rmSpan={title:'四股单向力 · 改变力臂检查正负矩',param:['水平力臂 a',0,50,30,1,' mm'],second:['竖直力臂 b',0,50,50,1,' mm'],presets:[['正负都有',30,50],['缺负矩',0,50],['全部共点',0,0]],display:(a,b)=>{
   const x=140,y=112
   return [rect(64,36,152,152)+line([29,y-a],[64,y-a],gold,6)+line([216,y+a],[251,y+a],gold,6)+line([x-b,9],[x-b,36],sea,6)+line([x+b,188],[x+b,215],sea,6)+dot([x,y],ink,4)+head('每股单位力的矩')+row(45,fmt(-a/1000)+' N·m',gold)+row(96,fmt(b/1000)+' N·m')+row(147,a*b?'力闭合':'缺少方向',a*b?sea:gold),'四力均向内。'+(a*b?'按正力臂配比可使两对力矩相消。':'至少有一个符号的纯矩不能生成。')]
  }}
  data.rmTilt={title:'间距 100 mm · 两侧法向相反',param:['右指相对错高',-70,70,30,1,' mm'],second:['摩擦系数',.1,.7,.5,.05,''],presets:[['严格内部',30,.5],['锥边',50,.5],['超出',60,.5]],display:(h,m)=>{
   const p=[70,116+.7*h],q=[210,116-.7*h],d=100*m-abs(h)
   const cone=(p,s)=>line(p,[p[0]+80*s,p[1]+m*80],sea,2)+line(p,[p[0]+80*s,p[1]-m*80],sea,2)
   return [cone(p,1)+cone(q,-1)+line(p,q,gold)+dot(p)+dot(q)+head('连线与水平夹角')+row(45,fmt(atan2(abs(h),100)/rad)+'°',gold)+row(96,'锥半角 '+fmt(Math.atan(m)/rad)+'°')+row(147,d>1e-9?'严格内部':abs(d)<1e-9?'边界':'锥外',d>1e-9?sea:gold),'错高余量 '+fmt(d)+' mm。绿线为两侧摩擦锥边，橙线连接两触点。']
  }}
  data.rmFinger={title:'速度和功率核对 · 左右切力 4.8 与 3.2 N',param:['上行速度',0,.05,.03,.005,' m/s'],second:['角速度',-.8,.8,.4,.05,' rad/s'],display:(v,w)=>{
   const l=v-.05*w,r=v+.05*w
   return [at(1000*l,1000*r)+head('接触点速度 / m/s')+row(45,'左 '+fmt(l),gold)+row(96,'右 '+fmt(r))+row(147,'盒心 '+fmt(8*v-.08*w)+' W'),'指尖总功率 '+fmt(4.8*l+3.2*r)+' W。负线速度代表该侧正在下降。']
  }}
  data.rmWheel={title:'追踪初始接触标记 · 半径 20 mm，纯滚动',param:['滚过角度',0,3,.5,.05,' rad'],display:t=>{
   const x=81+42*t,h=20*(1-cos(t)),p=[x-42*sin(t),119+42*cos(t)]
   return [line([16,161],[262,161],muted,3)+dot([x,119],sea,42)+line([x,119],p,gold)+dot([x,161],ink,5)+dot(p,gold,5)+label(138,201,'橙点为初始材料标记')+head('位移 / mm')+row(45,'接触前移 '+fmt(20*t))+row(96,'标记前移 '+fmt(20*(t-sin(t))),gold)+row(147,'离地 '+fmt(h),gold),'标记离地 '+fmt(h)+' mm。黑点表示此刻正在与桌面接触的位置。']
  }}
  data.rmLatitude={title:'半径 20 mm 的球面 · 改变纬度',param:['纬度',-89,89,60,1,'°'],display:t=>{
   const s=cos(t*rad),y=114-89*sin(t*rad)
   return [dot([140,114],sea,89)+line([140,25],[140,203],pale,2)+line([140-89*s,y],[140+89*s,y],gold,5)+dot([140+89*s,y],gold)+head('经度改变 0.1 rad')+row(45,'纬圈半径 '+fmt(20*s)+' mm')+row(96,'弧长 '+fmt(2*s)+' mm',gold)+row(147,'曲率 0.05 / mm'),'弧长 '+fmt(2*s)+' mm。橙线表示纬圈直径。极点附近经度尺度趋零。']
  }}
  data.rmRoll={title:'两凸面滚动 · 相对角速率 2 rad/s',param:['指半径',10,45,20,1,' mm'],second:['物面曲率',0,60,40,1,' × 1/1200 mm⁻¹'],presets:[['物面为平面',20,0],['两等径球',20,60],['30 mm 球',20,40]],display:(r,n)=>{
    const k=n/1200
    const eff=r/(1+r*k),surface=Array.from({length:81},(_,j)=>{const x=j-40,u=Math.max(-1,Math.min(1,k*x));return [140+(k?u/k:x)*2,132+(k?u*u/(k*(1+sqrt(1-u*u))):0)*2]})
    return [dot([140,132-1.3*r],sea,1.3*r)+path(surface,gold)+dot([140,132],ink,4)+label(140,213,'接触附近示意')+head('曲率和的倒数')+row(45,fmt(eff)+' mm')+row(96,'弧速 '+fmt(2*eff)+' mm/s',gold)+row(147,k?'凸面':'平面'),'弧速 '+fmt(2*eff)+' mm/s。两侧弧长速率相同，角参数速率未必相同。']
  }}
  data.rmFeasible={title:'托重 8 N，外矩 0.08 N·m · 同时检查力和速度',param:['摩擦系数',.3,.7,.5,.01,''],second:['角速度',-.6,.6,.4,.05,' rad/s'],presets:[['超速',.5,.4],['摩擦不足',.47,.2],['两项通过',.5,.1]],display:(m,w)=>{
   const df=10*m-4.8,dv=.04-(.03+.05*abs(w))
   return [at(1300*(.03-.05*w),1300*(.03+.05*w))+line([27,69],[252,69],ink,2,'4 4')+head('最小余量')+row(45,fmt(df)+' N',df<0?gold:sea)+row(96,fmt(dv)+' m/s',dv<0?gold:sea)+row(147,df<0||dv<0?'超出限制':'两项可行',df<0||dv<0?gold:sea),'摩擦余量 '+fmt(df)+' N，速率余量 '+fmt(dv)+' m/s。虚线表示竖直速度上限。']
  }}
 }
 // Constrained motion and load allocation, SI unless noted.
 {
  const row=(y,t,c=sea)=>panel(288,y,217,38,t,c)
  const vals=(a,b,c,w=sea)=>row(35,a)+row(94,b,gold)+row(153,c,w)
  const bars=(x,y,cap,s,t,u)=>line([20,177],[260,177],ink,2)+rect(54,177-x*s,53,x*s,'#b4dfcd')+rect(172,177-y*s,53,y*s,'#ffd3ab')+label(81,204,t)+label(199,204,u)+line([20,177-cap*s],[260,177-cap*s],muted,2,'5 4')
  const lift=(a,n,drive=false)=>{
   const l=4.8+.4*a,r=l-1.6,d=fmt(.5*n-l),extra=drive ? .1*a : 0
   return [bars(l,r,n/2,23,'左切力','右切力')+label(140,26,'虚线为摩擦上限')+vals('左 '+fmt(l+extra)+' N','右 '+fmt(r+extra)+' N','余量 '+d+' N',d<=0?gold:sea),
   (drive?'右栏前两项是驱动，柱高是实际切力。':'两侧都要满足摩擦界。')+'最小余量 '+d+' N，'+(d<0?'无法黏着。':d===0?'到达边界。':'有余量。')]
  }
  data.rmLift={title:'向上启动 · 外加逆时针力矩 0.08 N·m',param:['向上加速度',0,2,.2,.05,' m/s²'],second:['单侧压力',8,12,10,.1,' N'],presets:[['静态',0,10],['临界',.5,10],['失去黏着',1,10]],display:(a,n)=>lift(a,n)}
  data.rmBob={title:'最低点的摆球 · 质量 1 kg',param:['水平速率',0,4,2,.1,' m/s'],second:['杆长',.25,1,.5,.05,' m'],presets:[['静止',0,.5],['运动',2,.5],['加长',2,1]],display:(v,l)=>{
   const y=45+129*l,t=10+v*v/l
   return [line([140,25],[140,y],ink,3)+dot([140,25])+dot([140,y],sea,12)+line([140,y],[140+25*v,y],gold,5)+label(140,211,'水平速度与杆垂直')+vals('重力 10 N','向心合力 '+fmt(t-10)+' N','拉力 '+fmt(t)+' N'),'杆上拉力 '+fmt(t)+' N。约束行取位置向量时，乘子为 '+fmt(t/l)+' N/m。']
  }}
  data.rmWheelMass={title:'滚轮自转惯量 0.01 kg·m² · 转矩 0.06 N·m',param:['半径',.05,.2,.1,.01,' m'],second:['质量',1,4,2,.25,' kg'],presets:[['原轮',.1,2],['加倍半径',.2,2]],display:(r,m)=>{
   const z=m*r*r,R=400*r
   return [line([28,181],[258,181],muted,2)+dot([138,181-R],sea,R,'#e1f3eb')+line([138,181-R],[138+R,181-R],gold)+label(138,210,'无滑滚动')+vals('自转惯量 0.01','附加惯量 '+fmt(z),fmt(.06/(.01+z))+' rad/s²'),'角加速度 '+fmt(.06/(.01+z))+' rad/s²。架空时为 6 rad/s²。']
  }}
  data.rmMassMap={title:'从关节到盒心 · 惯量 0.002 kg·m²',param:['速度比',0,25,10,1,' rad/m'],presets:[['原位',10],['速度比翻倍',20]],display:h=>{
   const z=.002*h*h
   return [bars(.8,z,.8,108,'盒子','折算值')+vals('盒子 0.8 kg','附加 '+fmt(z)+' kg','合计 '+fmt(.8+z)+' kg'),'合计 '+fmt(.8+z)+' kg。虚线为盒子自身质量，随速度比变化的只有右栏折算质量。']
  }}
  data.rmBar={title:'共线驱动 · 总推力 2 N，实际加速度 2 m/s²',param:['轻侧输入',.2,1.4,1,.05,' N'],presets:[['输入均分',1],['传力均分',.8]],display:u=>{
   const x=fmt(u-.2),y=fmt(1.4-u)
   return [bars(x,y,.6,112,'轻侧传力','重侧传力')+vals('轻侧 '+x+' N','重侧 '+y+' N','内力系数 '+fmt(u-.8)+' N'),'轻侧相对均分值的内力系数 '+fmt(u-.8)+' N。虚线表示两侧都传 0.6 N。']
  }}
  data.rmRail={title:'水平目标 0.1 m/s · 投影到斜轨',param:['轨道角度',0,90,53,1,'°'],presets:[['水平',0],['倾斜',53],['竖直',90]],display:q=>{
   const x=cos(q*rad),y=sin(q*rad),o=[52,187],p=[52+164*x*x,187-164*x*y]
   return [line(o,[52+180*x,187-180*y],muted,2)+line(o,[216,187],gold)+line(o,p,sea,6)+line(p,[216,187],ink,2,'4 4')+dot(p)+vals('沿轨 '+fmt(.1*x)+' m/s','缺失 '+fmt(.1*y)+' m/s','竖直 '+fmt(.1*x*y)+' m/s'),'缺失 '+fmt(.1*y)+' m/s。橙色为目标，绿色为投影，虚线为不可实现的误差。']
  }}
  data.rmSpring={title:'电机锁在 10 和 0 mm · 负伸量时松弛',param:['关节角',-.2,.8,.2,.01,' rad'],presets:[['第二根松弛',-.1],['原位',.2],['净力矩为零',.5]],display:q=>{
   const x=10-10*q,y=Math.max(0,10*q)
   return [bars(x,y,0,12,'第一根','第二根')+vals('张力 '+fmt(x)+' N','张力 '+fmt(y)+' N','净矩 '+fmt(.01*(x-y))+' N·m'),'净矩 '+fmt(.01*(x-y))+' N·m。'+(q<=0?'第二根不提供张力。':'两根都张紧。')]
  }}
  data.rmTaut={title:'预紧可行区间 · 张力限值 2 至 10 N',param:['共同偏置',0,10,6,.25,' N'],second:['目标力矩',0,.1,.06,.005,' N·m'],presets:[['张力过低',4,.06],['两边有余量',6,.06],['区间为空',6,.09]],display:(c,t)=>{
   const h=50*t,l=2+h,r=10-h,v=fmt(Math.min(c-l,r-c))
   return [line([31,115],[261,115],pale,5)+(l<=r?line([31+23*l,115],[31+23*r,115],sea,12):'')+dot([31+23*c,115],gold)+label(31,149,'0')+label(261,149,'10')+label(146,77,l<=r?'偏置 '+fmt(l)+' 至 '+fmt(r)+' N':'没有可行偏置')+vals('第一根 '+fmt(c+h)+' N','第二根 '+fmt(c-h)+' N','余量 '+v+' N',v<0?gold:sea),'最小张力余量 '+v+' N。负数表示违反上下界，负张力只是不可行的数学要求。']
  }}
  data.rmCatch={title:'位置落后时，反馈会提高要求的加速度',param:['位置落后',0,2,1,.1,' mm'],second:['位置增益',50,500,100,10,' s⁻²'],presets:[['小修正',1,100],['恰在边界',1,300],['指令超限',1,400]],display:(e,k)=>{
   const a=.2+e*.001*k,d=fmt(.2-.4*a)
   return [bars(.2,a,.5,120,'期望','修正后')+vals('命令 '+fmt(a)+' m/s²','左切力 '+fmt(4.8+.4*a)+' N','余量 '+d+' N',d<=0?gold:sea),'余量 '+d+' N。虚线是压力 10 N 下的临界加速度 0.5 m/s²。']
  }}
  data.rmLiftTest={title:'左图看实际切力，右栏看两侧驱动',param:['加速度',0,2,1,.05,' m/s²'],second:['单侧压力',8,12,10,.1,' N'],presets:[['超界',1,10],['加压',1,11],['减速启动',.2,10]],display:(a,n)=>lift(a,n,true)}
 }
 // Bracket loops and their physical scales.
 {
  const vals=(a,b,c)=>panel(282,38,222,38,a)+panel(282,96,222,38,b,gold)+panel(282,154,222,38,c)
  const axes=(x,y)=>line([15,y],[262,y],pale,2)+line([x,16],[x,201],pale,2)
  const square=(a,b)=>axes(47,150)+path([[47,150],[47+350*a,150],[47+350*a,150-285*b],[47,150-285*b],[47,150]],sea)+dot([47+350*a,150],gold,5)+label(138,218,'橙点为第一步终点')
  data.rmMirror={title:'两次镜像滚动 · 平面轨迹',param:['转角',0,45,30,1,'°'],second:['单程',.05,.25,.2,.01,' m'],presets:[['直行',0,.2],['镜像',30,.2],['大角度',45,.2]],display:(q,s)=>{
   const x=cos(q*rad)*s,y=sin(q*rad)*s,p=(a,b)=>[143+450*a,190-450*b],mid=p(x-s,y),end=p(0,2*y)
   return [axes(143,190)+path([p(0,0),p(x,y),mid])+path([mid,p(-s,2*y),end],gold)+dot(mid)+dot(end,gold)+label(141,218,'绿色第一遍，橙色第二遍')+vals('首段净 x '+fmt(1000*(x-s))+' mm','最终 x 0 mm','侧移 '+fmt(2000*y)+' mm'),'合计侧移 '+fmt(2000*y)+' mm。两段航向和自转变化量都回零。']
  }}
  data.rmAxle={title:'轮半径 0.1 m · 看世界坐标与局部坐标',param:['航向',-90,90,30,5,'°'],second:['自转速度',-3,3,2,.1,' rad/s'],presets:[['斜向滚动',30,2],['反转',30,-2]],display:(q,w)=>{
   const x=.1*w*cos(q*rad),y=.1*w*sin(q*rad),p=[140+300*x,111-300*y]
   return [axes(140,111)+line([140-65*sin(q*rad),111-65*cos(q*rad)],[140+65*sin(q*rad),111+65*cos(q*rad)],gold,3)+line([140,111],p,sea,6)+dot(p)+label(140,221,'橙色轮轴，绿色速度')+vals('世界 x '+fmt(x)+' m/s','世界 y '+fmt(y)+' m/s','轮轴分量 0 m/s'),'世界 y '+fmt(y)+' m/s。轮轴方向与平移速度垂直。']
  }}
  data.rmFlow={title:'同一个终点投影，不同的高度',param:['沿 x 的步长',0,.5,.2,.02,''],second:['沿 y 的步长',0,.5,.3,.02,''],presets:[['先后差异',.2,.3],['没有横边',0,.3]],display:(a,b)=>{
   const x=48+365*a,y=175-290*b
   return [axes(48,175)+path([[48,175],[x,175],[x,y]])+path([[48,175],[48,y],[x,y]],gold)+dot([x,y])+label(134,209,'绿色先走 x，橙色先走 y')+vals('先 x 后 y','先 y 后 x','高度差 '+fmt(a*b)),'高度差 '+fmt(a*b)+'。绿色路径的 y 段在 x = '+fmt(a)+' 处执行。']
  }}
  data.rmLoop={title:'沿矩形走一圈，高度增加多少？',param:['第一步',0,.5,.2,.02,''],second:['第二步',-.2,.4,.2,.02,''],presets:[['正向',.2,.2],['反向面积',.2,-.2],['步长减半',.1,.1]],display:(a,b)=>[square(a,b)+vals('回到 x = 0','回到 y = 0','高度变化 '+fmt(a*b)),'有向面积 '+fmt(a*b)+'，等于这一圈的净高度变化。']}
  data.rmSTLC={title:'单位速率走四条等长边',param:['总时间',.08,1.6,.8,.04,' s'],presets:[['原时间',.8],['减半',.4]],display:t=>[square(t/4,t/4)+vals('单步 '+fmt(t/4)+' s','总时间 '+fmt(t)+' s','净变化 '+Number((t*t/16).toFixed(5))),'本回路净变化 '+Number((t*t/16).toFixed(5))+'。时间减半后只保留四分之一。']}
  data.rmHopper={title:'零角动量下的摆腿回路',param:['第二次腿长',.1,.5,.4,.01,' m'],second:['第一次摆角',-.5,.5,.3,.05,' rad'],presets:[['伸长',.4,.3],['等长',.2,.3],['收短',.1,.3]],display:(r,q)=>{
   const k=r*r/(.2+r*r),z=(k-1/6)*q
   const leg=(x,h,a,c)=>rect(x-34,26,68,27)+line([x,52],[x+260*h*sin(a),52+260*h*cos(a)],c,5)+dot([x+260*h*sin(a),52+260*h*cos(a)],c,8)
   return [leg(68,.2,q,sea)+leg(196,r,0,gold)+label(131,210,'示意仅显示相对腿角')+vals('先转 '+fmt(-q/6)+' rad','回摆 '+fmt(k*q)+' rad','净转 '+fmt(z)+' rad'),'躯干净转 '+fmt(z)+' rad。两次腿长相同则抵消。']
  }}
  data.rmThird={title:'镜像矩形消去二阶量，留下三阶量',param:['半宽 a',.05,.45,.2,.05,''],second:['高度 b',.05,.45,.2,.05,''],presets:[['初值',.2,.2],['同时减半',.1,.1]],display:(a,b)=>{
   const h=265*b,w=243*a,z=Number((a*a*b).toFixed(6))
   return [axes(138,174)+path([[138,174],[138+w,174],[138+w,174-h],[138,174-h],[138,174]])+path([[138,174],[138-w,174],[138-w,174-h],[138,174-h],[138,174]],gold)+label(138,214,'左右面积符号相反')+vals('右圈 z '+fmt(a*b),'左圈 z '+fmt(-a*b),'合计 w '+z),'二阶项抵消，三阶净变化 '+z+'。']
  }}
  data.rmCarRate={title:'汽车轴距 2 m · 与直立轮的转向比较',param:['前轮转角',-60,60,45,5,'°'],second:['后轴速度',-2,2,1,.1,' m/s'],presets:[['行驶',45,1],['停车',45,0],['倒车',45,-1]],display:(q,v)=>{
   const x=42*cos(q*rad),y=42*sin(q*rad),w=v*Math.tan(q*rad)/2
   return [rect(48,76,166,68)+line([24,110],[99,110],sea,10)+line([203-x,110+y],[203+x,110-y],gold,10)+label(140,198,'前轮角相对车身')+vals('轴距 2 m','前轮角 '+q+'°','航向 '+fmt(w)+' rad/s'),'车身转速 '+fmt(w)+' rad/s。停车打方向时车身不随之转动。']
  }}
  data.rmTiny={title:'四段回路的真实侧移与纵向残差',param:['步长',.05,.6,.2,.01,' rad'],presets:[['较大',.4],['减半',.2],['再减半',.1]],display:e=>{
   const x=100*e*(cos(e)-1),y=100*e*sin(e),t=[71+300*e*cos(e),182-300*e*sin(e)],p=[71+x*3,182-3*y]
   return [axes(71,182)+path([[71,182],t,p])+dot(p,gold)+label(143,213,'橙点为终点')+vals('纵向 '+Number(x.toFixed(5))+' mm','侧移 '+fmt(y)+' mm','二阶 '+fmt(100*e*e)+' mm'),'侧移 '+fmt(y)+' mm。纵向偏差为 '+Number(x.toFixed(5))+' mm。']
  }}
 }
 // Periodic steering and scale experiments.
 {
  const vals=(a,b,c)=>panel(280,32,224,39,a)+panel(280,93,224,39,b,gold)+panel(280,154,224,39,c)
  const trace=(f,n=64,c=sea)=>path(Array.from({length:n+1},(_,i)=>f(i/n)),c)
  const waves=(k,a=1,b=1)=>line([17,110],[258,110],pale,2)+trace(t=>[18+240*t,110-65*a*sin(2*PI*t)],120)+trace(t=>[18+240*t,110-65*b*cos(2*k*PI*t)],120,gold)+label(136,212,'一秒内的两个输入')
  const precise=x=>Number(x.toPrecision(5))
  data.rmGoal={title:'倒算单段路程 · 限制 15 mm',param:['转角',5,60,30,1,'°'],second:['目标侧移',5,30,20,1,' mm'],presets:[['超长',30,20],['缩短',45,20]],display:(q,d)=>{
   const s=d/(2*sin(q*rad)),z=Math.min(6,208/s)
   return [line([27,178],[27+z*s,178],pale,3)+line([27,178],[27+z*s*cos(q*rad),178-z*d/2],sea,5)+label(140,206,'斜边表示单段路程')+vals('侧移 '+d+' mm','单段 '+fmt(s)+' mm',s>15.000001?'超过 15 mm':'长度可行'),'单程 '+fmt(s)+' mm。还要核对航向是否可实现。']
  }}
  data.rmArea={title:'改变第二路相位 · x 速率为余弦',param:['相位差',-180,180,0,5,'°'],presets:[['正向',0],['退化',90],['反向',180]],display:q=>{
   const p=q*rad,z=.2*cos(p)
   return [trace(t=>[138+85*sin(2*PI*t),116+85*cos(2*PI*t+p)])+dot([138,116+85*cos(p)],gold)+vals('第二路 sin(2πt + δ)','单面积 '+fmt(z),'双面积 '+fmt(2*z)),'单面积 '+fmt(z)+'。画面按两轴各自幅度归一，橙点为起点。']
  }}
  data.rmBrockett={title:'同一目标绕几圈最省？',param:['目标增量',.01,.1,.04,.01,''],second:['完整圈数',1,4,1,1,''],presets:[['一圈',.04,1],['双圈',.04,2]],display:(z,n)=>{
   const a=sqrt(2*PI*n*z),r=a/(2*PI*n)
   return [dot([138,114],sea,700*r,'#e4f4ee')+line([138,114],[138+700*r,114],gold)+label(138,222,'每一圈的半径')+vals('半径 '+fmt(r),'幅值 '+fmt(a),'平方积分 '+fmt(a*a)),'幅值 '+fmt(a)+'，固定终点时平方积分与圈数成正比。']
  }}
  data.rmTwoFreq={title:'一倍频正弦与二倍频余弦',param:['一倍频系数 a/π',-2,2,2,.2,''],second:['二倍频幅值 b',-.8,.8,.4,.1,''],presets:[['原波形',2,.4],['反转 a',-2,.4],['反转 b',2,-.4]],display:(a,b)=>[waves(2,a/2,b/.8)+vals('前三级状态复位','原序 Δp '+precise(-a*a*b/16),'互换 Δq '+precise(a*a*b/32)),'原序 Δp '+precise(-a*a*b/16)+'。绿色和橙色按各自最大幅值归一。']}
  data.rmChain={title:'单链选频 · a = 2π',param:['频率倍数 k',1,5,2,1,''],second:['第二路幅值',.1,1,.8,.1,''],presets:[['第三项',1,.8],['第四项',2,.8],['第五项',3,.8]],display:(k,b)=>{
   const z=b*.5**k/[1,1,2,6,24,120][k]
   return [waves(k,1,b)+vals('目标 q'+(k+2),'频率比 1 比 '+k,'增量 '+precise(z)),'目标增量 '+precise(z)+'。绿色幅值按 2π 归一。频率越高，深层调节量越小。']
  }}
  data.rmFourier={title:'腿长变化 · 直接积分与一阶估算',param:['伸缩幅值',0,.15,.02,.005,' m'],second:['摆速幅值',.5,2,1,.1,' rad/s'],presets:[['小幅',.02,1],['大幅',.15,1]],display:(b,a)=>{
   let v=0
   for(let j=0;j<256;j++){const t=sin(2*PI*j/256),r=.2+b*t;v-=a*t*r*r/(.2+r*r)/256}
   if(!b)v=0
   return [trace(t=>[18+240*t,111-500*b*sin(2*PI*t)])+line([18,111],[258,111],muted,1)+label(138,214,'中位长度 0.2 m')+vals('积分 '+precise(v)+' rad','一阶 '+precise(-a*b*25/36)+' rad','差值 '+fmt(1000*(v+a*b*25/36))+' mrad'),'一阶近似 '+fmt(-a*b*25/36)+' rad。完整模型使用 256 点周期求和。']
  }}
  data.rmSec={title:'原车速 1 m/s · 前轮角 45°',param:['车身航向',0,80,60,1,'°'],presets:[['直行方向',0],['斜行',60],['接近侧向',80]],display:q=>{
   const c=cos(q*rad),x=44+150*c,y=182-150*sin(q*rad)
   return [line([44,182],[x,182],gold,6)+line([x,182],[x,y],pale,2)+line([44,182],[x,y],sea,5)+label(140,211,'橙色为世界 x 速度')+vals('x 速度 '+fmt(c)+' m/s','z₂ '+fmt(.5/c**3)+' /m','z₃ 速率 '+fmt(.5/c**2)+' /s'),'z₃ 速率 '+fmt(.5/c**2)+' /s。用原模型计算，航向角速度始终为 0.5 rad/s。']
  }}
  data.rmRitz={title:'终点偏差惩罚会改变候选排序',param:['惩罚系数',0,60,20,1,''],presets:[['偏好低能耗',5],['代价相同',20],['偏好到达',40]],display:g=>{
   const j=.5+.005*g
   return [rect(54,185-180*j,58,180*j,'#b4dfcd')+rect(161,77,58,108,'#ffdbb9')+label(83,209,'甲')+label(190,209,'乙')+vals('甲 '+fmt(j),'乙 0.6',g===20?'相同':g>20?'乙较小':'甲较小'),'代价差 '+fmt(j-.6)+'。甲有 0.1 终点误差，乙终点准确。']
  }}
  data.rmPhase={title:'先北行再东行 · 单位球面的角矩形',param:['最高纬度',0,70,30,5,'°'],second:['经度跨度',.1,1,.4,.05,' rad'],presets:[['示例',30,.4],['赤道',0,.4]],display:(q,b)=>{
   const z=sin(q*rad)*b
   return [rect(37,175-2*q,204*b,2*q)+line([37,175],[247,175],ink,2)+line([37,175],[37,175-2*q],gold)+label(141,206,'坐标展开，非等面积')+vals('单位球面积 '+fmt(z),'相位 '+fmt(-z)+' rad','10 mm 球 '+fmt(100*z)+' mm²'),'相位 '+fmt(-z)+' rad。真实面积还需乘半径平方。']
  }}
  data.rmPolygon={title:'多边形与圆 · 双面积目标 0.04',param:['分段数',4,64,8,1,''],presets:[['八边形',8],['加密',32]],display:n=>{
   const v=.04*sin(2*PI/n)/(2*PI/n)
   return [dot([133,113],pale,90)+trace(t=>[133+90*sin(2*PI*t),113+90*cos(2*PI*t)],n)+vals('单面积 '+precise(v/2),'双面积 '+precise(v),'差值 '+precise(v-.04)),'双面积 '+precise(v)+'。增加段数，内接面积逐渐接近圆。']
  }}
  data.rmDelay={title:'滑台远程观测 · 时间差换成位置差',param:['滑台速度',0,40,20,1,' mm/s'],second:['合计延迟',0,400,200,10,' ms'],presets:[['原例',20,200],['延迟减半',20,100]],display:(v,t)=>{
   const d=v*t/1000
   return [line([24,118],[255,118],pale,4)+dot([29,118],gold,11)+dot([29+13*d,118],sea,7)+label(140,180,'橙色观测，绿色执行')+vals('速度 '+v+' mm/s','延迟 '+t+' ms','偏移 '+fmt(d)+' mm'),'位置差 '+fmt(d)+' mm。匀速假定，未计人为反应或制动。']
  }}
  data.rmBase={title:'基座转动，关节角不变',param:['基座转角',0,30,2,.5,'°'],second:['离轴距离',.1,.6,.4,.05,' m'],presets:[['桌面台架',2,.4],['减半半径',2,.2]],display:(q,r)=>{
   const t=q*rad,x=[31+345*r,155],y=[31+345*r*cos(t),155-345*r*sin(t)],d=2000*r*sin(t/2)
   return [line([31,155],x,pale)+line([31,155],y,sea)+line(x,y,gold,6)+label(139,201,'橙色为末端弦长')+vals('转角 '+q+'°','半径 '+r+' m','偏差 '+fmt(d)+' mm'),'弦长 '+fmt(d)+' mm。角度差不随离轴距离改变。']
  }}
  data.rmPivot={title:'理想孔心台架 · 横向分量与小角近似',param:['伸出量',20,150,100,5,' mm'],second:['角偏差',0,.5,.01,.01,' rad'],presets:[['小角',100,.01],['较大角度',100,.5]],display:(s,q)=>{
   const x=42+1.4*s*cos(q),y=140-1.4*s*sin(q)
   return [line([42,140],[253,140],pale,2)+line([42,140],[x,y],sea,5)+dot([42,140],ink)+line([x,140],[x,y],gold,4)+label(140,201,'橙色为横向变化')+vals('伸出 '+s+' mm','横移 '+fmt(s*sin(q))+' mm','线性 '+fmt(s*q)+' mm'),'横移 '+fmt(s*sin(q))+' mm。伸出量固定，未计轴向进给。']
  }}
  data.rmScale={title:'相似缩放 · 同形状同密度',param:['长度比例',.1,1,.5,.05,''],presets:[['原尺寸',1],['一半',.5],['十分之一',.1]],display:s=>[rect(46,35,160,160)+rect(46,195-160*s,160*s,160*s,'#69ae9f')+label(130,218,'同比例缩小的截面')+vals('质量比 '+precise(s**3),'重力矩比 '+precise(s**4),'惯量比 '+precise(s**5)),'惯量比 '+precise(s**5)+'。不包含材料、摩擦与驱动方式变化。']}
 }
 // Appendix A/B. A planar section visualizes frame changes in SE(3).
 {
  const vals=(a,b,c)=>panel(278,33,227,38,a)+panel(278,95,227,38,b,gold)+panel(278,157,227,38,c)
  const graph=(x,y)=>line([18,y],[256,y],pale,2)+line([x,16],[x,197],pale,2)
  const lever=(r,f)=>line([29,134],[29+360*r,134],ink,6)+dot([29,134])+line([29+360*r,134],[29+360*r,134-11*f],gold,5)+dot([29+360*r,134-11*f],gold)+label(133,191,'杆与力垂直')
  data.rmRod={title:'端点与关节功率 · 角速度 2 rad/s',param:['杆长',.1,.6,.4,.05,' m'],second:['端点力',0,8,5,.5,' N'],presets:[['端点',.4,5],['靠近转轴',.2,5]],display:(r,f)=>[lever(r,f)+vals('速度 '+fmt(2*r)+' m/s','力矩 '+fmt(r*f)+' N·m','功率 '+fmt(2*r*f)+' W'),'端点功率 '+fmt(2*r*f)+' W，关节功率 '+fmt(2*r*f)+' W。']}
  data.rmWrap={title:'20 ms 内跨过接缝 · 假设增量小于半圈',param:['起点',340,359,359,1,'°'],second:['终点',0,20,1,1,'°'],presets:[['跨零',359,1],['较大步长',350,10]],display:(a,b)=>{
   const p=x=>[125+88*cos(x*rad),114-88*sin(x*rad)],h=360+b-a
   return [dot([125,114],pale,88)+line([125,114],p(a),gold)+line([125,114],p(b),sea)+dot(p(a),gold,4)+dot(p(b),sea,4)+vals('直接相减 '+(b-a)+'°','连续增量 '+h+'°','速度 '+fmt(h*rad/.02)+' rad/s'),'连续增量 '+h+'°，必须有相邻位移的先验范围。']
  }}
  data.rmChart={title:'单位圆上半部 · 横坐标相反，纵坐标相同',param:['偏离圆顶',0,80,15,1,'°'],presets:[['重合',0],['分开',30]],display:q=>{
   const x=sin(q*rad),y=cos(q*rad)
   return [graph(133,153)+path(Array.from({length:91},(_,i)=>[133+108*cos(i*2*rad),153-108*sin(i*2*rad)]),muted,2)+line([133-108*x,153-108*y],[133+108*x,153-108*y],gold,2)+dot([133-108*x,153-108*y],gold)+dot([133+108*x,153-108*y])+vals('横坐标 '+fmt(-x)+' 和 '+fmt(x),'共同 y '+fmt(y),'横坐标差 '+fmt(2*x)),'横坐标差 '+fmt(2*x)+'。圆顶附近单靠纵坐标分不清两侧。']
  }}
  data.rmDual={title:'水平杆 0.4 m · 关节角速度 2 rad/s',param:['水平力',-6,6,3,.5,' N'],second:['竖直力',-6,6,5,.5,' N'],presets:[['斜向',3,5],['沿杆',5,0]],display:(x,y)=>[line([20,110],[148,110],ink,6)+dot([148,110])+line([148,110],[148+15*x,110-15*y],gold,5)+label(130,220,'橙色为端点受力')+vals('轴向 '+x+' N','力矩 '+fmt(.4*y)+' N·m','功率 '+fmt(.8*y)+' W'),'关节力矩 '+fmt(.4*y)+' N·m。沿杆分量在当前姿态不做功。']}
  data.rmExp={title:'本体向前 0.4 m/s · 同时绕 z 转 1 rad/s',param:['累计转角',0,360,90,5,'°'],presets:[['四分之一圈',90],['半圈',180],['整圈',360]],display:q=>{
   const t=q*rad,p=a=>[135+84*sin(a),190-84*(1-cos(a))]
   return [path(Array.from({length:101},(_,i)=>p(i*t/100)))+dot(p(0),ink)+dot(p(t),gold)+label(135,219,'橙点为终点')+vals('x '+fmt(.4*sin(t))+' m','y '+fmt(.4*(1-cos(t)))+' m','路程 '+fmt(.4*t)+' m'),'路程 '+fmt(.4*t)+' m，位移大小 '+fmt(.8*sin(t/2))+' m。']
  }}
  data.rmOrders={title:'沿 x 的平移参数 0.4 m · 比较两种指数',param:['转角',0,180,90,5,'°'],presets:[['纯平移',0],['四分之一圈',90]],display:q=>{
   const t=q*rad,X=t ? .4*sin(t)/t : .4,Y=t ? .4*(1-cos(t))/t : 0,x=.4*cos(t),y=.4*sin(t)
   return [graph(134,155)+dot([134+260*X,155-260*Y])+dot([134+260*x,155-260*y],gold)+label(135,211,'绿色组合，橙色依次相乘')+vals('组合 x '+fmt(X)+' m','乘积 x '+fmt(x)+' m','相差 '+fmt(hypot(X-x,Y-y))+' m'),'组合终点 ('+fmt(X)+', '+fmt(Y)+') m，乘积终点 ('+fmt(x)+', '+fmt(y)+') m。']
  }}
  data.rmAxisSign={title:'轴上点的速度 · 转轴沿 z，角速度 1 rad/s',param:['轴的 x 位置',-.5,.5,.4,.05,' m'],presets:[['正偏置',.4],['负偏置',-.4],['过原点',0]],display:x=>[graph(135,110)+line([135+215*x,110],[135+215*x,110-170*x],gold,5)+dot([135+215*x,110])+label(140,216,'橙色为错号后的点速度')+vals('正确 vᵧ '+fmt(-x)+' m/s','正确点速 0 m/s','错号后 '+fmt(2*x)+' m/s'),'错号后的 y 速度 '+fmt(2*x)+' m/s。轴过原点时无法识别这个错误。']}
  data.rmShear={title:'单位正方形经过剪切 · 面积恒定',param:['剪切系数',-1.5,1.5,1,.05,''],presets:[['正交',0],['剪切',1]],display:k=>{
   const s=(sqrt(k*k+4)+abs(k))/2,x=106+56*k
   return [rect(106,122,56,56)+path([[106,178],[162,178],[x+56,122],[x,122],[106,178]])+label(133,68,'两个奇异值的乘积为 1')+vals('最长轴 '+fmt(s),'最短轴 '+fmt(1/s),'面积比 1'),'最短轴 '+fmt(1/s)+'。体积比不变，但最弱方向可以变差。']
  }}
  data.rmVolume={title:'两段总长 0.8 m · 腕心可达半径',param:['第一段',.1,.7,.3,.01,' m'],presets:[['偏心',.3],['中点',.4]],display:l=>{
   const a=abs(2*l-.8)
   return [dot([133,111],sea,95,'#deeee9')+(a>1e-8?dot([133,111],gold,a/.8*95,'white'):'')+label(133,117,'腕心截面')+vals('第二段 '+fmt(.8-l)+' m','最小半径 '+fmt(a)+' m','最大半径 0.8 m'),'最小半径 '+fmt(a)+' m。等长两杆填补中心空洞，尚需检查姿态范围。']
  }}
  data.rmScara={title:'SCARA 俯视图 · 前两轴按正文设置，升降 40 mm',param:['腕角',-180,180,90,5,'°'],second:['工具偏心',0,60,0,5,' mm'],presets:[['轴上',90,0],['偏心',90,40],['旋转',0,40]],display:(q,d)=>{
   const x=-300+d*cos(q*rad),y=200+d*sin(q*rad)
   return [path([[228,178],[72,178],[72,74]],sea,6)+dot([228,178],ink)+dot([72,178])+dot([72,74])+line([72,74],[72+41*cos(q*rad),74-41*sin(q*rad)],gold)+dot([228+.52*x,178-.52*y],gold,5)+label(140,215,'橙点为实际工具点')+vals('x '+fmt(x)+' mm','y '+fmt(y)+' mm','航向 '+q+'°'),'工具点 ('+fmt(x)+', '+fmt(y)+') mm。零偏心时腕轴只改变航向。']
  }}
 }
 function draw(node,name,old){
  const item=data[name],params=[item.param,item.second].filter(Boolean)
  const values=Array.isArray(old)?old:[old]
  node.innerHTML='<figcaption>'+item.title+'</figcaption><svg viewBox="0 0 510 232" role="img" aria-label="'+item.title+'"></svg>'+
   params.map((p,i)=>'<label>'+p[0]+'<output></output><input type="range" min="'+p[1]+'" max="'+p[2]+'" step="'+p[4]+'" value="'+(values[i]??p[3])+'"></label>').join('')+
   (item.presets?'<div class="bar">'+item.presets.map(a=>'<button>'+a[0]+'</button>').join('')+'</div>':'')+
   '<div class="result" aria-live="polite"></div>'
  const inputs=[...node.querySelectorAll('input')]
  function refresh(){
   const [svg,caption]=item.display(...inputs.map(el=>Number(el.value)))
   node.querySelector('svg').innerHTML=svg
   inputs.forEach((el,i)=>el.previousElementSibling.textContent=el.value+params[i][5])
   node.querySelector('.result').textContent=caption
  }
  node.querySelectorAll('button').forEach((button,j)=>button.onclick=()=>{
    inputs.forEach((el,i)=>el.value=item.presets[j][i+1])
    inputs[0].dispatchEvent(new Event('input',{bubbles:true}))
  })
  inputs.forEach(el=>el.addEventListener('input',refresh))
  refresh()
 }
 return {draw,data}
})()
