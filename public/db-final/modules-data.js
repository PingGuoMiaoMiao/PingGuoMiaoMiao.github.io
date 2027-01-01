const MODULES = [
    {
      id: 1,
      title: "数据库系统概述",
      tag: "客观题高频",
      time: "15 分钟",
      goal: "分清 DB / DBMS / DBS，掌握数据模型三要素、三级模式与两级映象、关系模型基本性质。",
      basic: `
        <h3>1. 三个核心概念</h3>
        <div class="kv-grid">
          <div class="kv"><b>DB 数据库</b>长期存储在计算机内、有组织、可共享的数据集合。</div>
          <div class="kv"><b>DBMS 数据库管理系统</b>位于用户与操作系统之间的数据管理软件。</div>
          <div class="kv"><b>DBS 数据库系统</b>引入数据库后的整个计算机系统。</div>
        </div>
        <p class="callout"><b>关系：</b>DBS ⊃ DB + DBMS。DBMS 不是数据库本身，而是管理数据库的软件。</p>

        <h3>2. 数据模型三要素</h3>
        <ul>
          <li><b>数据结构：</b>描述系统的静态特性。</li>
          <li><b>数据操作：</b>描述系统的动态特性（检索、插入、删除、修改）。</li>
          <li><b>完整性约束条件：</b>保证数据正确、有效、相容。</li>
        </ul>

        <h3>3. 三类数据模型</h3>
        <p><b>概念模型</b>（E-R 模型，面向用户）→ <b>逻辑模型</b>（层次、网状、关系、面向对象）→ <b>物理模型</b>（面向计算机）。</p>

        <h3>4. 三级模式与两级映象</h3>
        <div class="kv-grid">
          <div class="kv"><b>外模式</b>某个用户看到的局部数据逻辑结构，对应视图。</div>
          <div class="kv"><b>模式</b>全体数据的全局逻辑结构。</div>
          <div class="kv"><b>内模式</b>数据的物理存储方式。</div>
        </div>
        <p><b>外模式 / 模式映象</b> → 逻辑独立性；<b>模式 / 内模式映象</b> → 物理独立性。</p>

        <h3>5. 关系模型与基本术语</h3>
        <p>关系模型用二维表表示；每一列来自同一个域、列名唯一、行列次序可交换、元组不能重复、每个分量必须是不可再分的原子值（1NF）。</p>
        <p><b>候选码：</b>能唯一标识元组且不含多余属性；<b>主码：</b>从候选码中选定的一个；<b>主属性：</b>包含在任一候选码中的属性；<b>外码：</b>本关系中的非码属性，却是另一关系的主码。</p>
      `,
      advanced: `
        <h3>选择题最爱考的区别</h3>
        <div class="trap"><b>陷阱 1：</b>“DBS 就是 DB”错误。DBS 包括 DB、DBMS、应用程序和人员等。</div>
        <div class="trap"><b>陷阱 2：</b>“视图对应模式”错误。视图对应外模式。</div>
        <div class="trap"><b>陷阱 3：</b>“不同列必须来自不同域”错误。不同列可以来自同一个域，但列名必须唯一。</div>
        <div class="trap"><b>陷阱 4：</b>“能推出全部属性就是候选码”不严谨。能推出全集只是超码；候选码还要求极小，不能含多余属性。</div>
        <div class="trap"><b>陷阱 5：</b>逻辑独立性靠“外模式 / 模式映象”，物理独立性靠“模式 / 内模式映象”，方向不要记反。</div>
        <p class="callout"><b>一句话记忆：</b>外模式是“用户看到的”，模式是“全局逻辑”，内模式是“怎么存”；两级映象分别保逻辑、物理独立性。</p>
      `,
      quiz: [
        { id: "m1q1", q: "DBS 包括 DB 和 DBMS。", options: ["正确", "错误"], answer: 0, explain: "DBS 是引入数据库后的整个计算机系统，包含 DB、DBMS、应用程序和人员等。" },
        { id: "m1q2", q: "保证物理独立性的是哪组映象？", options: ["外模式 / 模式映象", "模式 / 内模式映象", "外模式 / 内模式映象", "DB / DBMS"], answer: 1, explain: "外模式 / 模式映象保证逻辑独立性；模式 / 内模式映象保证物理独立性。" },
        { id: "m1q3", q: "视图对应三级模式中的哪个？", options: ["外模式", "模式", "内模式", "存储模式"], answer: 0, explain: "外模式又称子模式或用户模式，视图对应外模式。" },
        { id: "m1q4", q: "关系模型中，不同列必须来自不同的域。", options: ["正确", "错误"], answer: 1, explain: "不同列可以来自同一个域，但列名必须唯一；每一列的分量必须来自同一个域。" },
        { id: "m1q5", q: "候选码的定义是？", options: ["能唯一标识元组且不含多余属性的属性或属性组", "能唯一标识元组但可以含多余属性", "表中的任意一个属性", "另一关系的主码"], answer: 0, explain: "能唯一标识元组是基础，还要不含多余属性；只满足前者可能是超码。" }
      ]
    },
    {
      id: 2,
      title: "关系代数",
      tag: "综合题必练",
      time: "20 分钟",
      goal: "会算并、交、差、选择、投影、自然连接，掌握计算顺序和去重要求。",
      basic: `
        <h3>1. 传统集合运算</h3>
        <p>并 R∪S、交 R∩S、差 R−S、笛卡尔积 R×S。要求 R、S 属性个数相同，且对应属性来自同一个域。</p>

        <h3>2. 专门的关系运算</h3>
        <div class="kv-grid">
          <div class="kv"><b>选择 σF(R)</b>按条件筛选元组（行）。</div>
          <div class="kv"><b>投影 ΠA(R)</b>选取若干属性列，并去掉重复行。</div>
          <div class="kv"><b>连接 ⋈</b>按条件拼接两个关系；自然连接按同名属性等值连接，并去掉重复列。</div>
          <div class="kv"><b>除 ÷</b>用于“对所有 / 全部”类查询，记住符号和用途。</div>
        </div>

        <h3>3. 各种连接的区别</h3>
        <p><b>内连接</b>只保留两边都能匹配的记录；<b>左外连接</b>保留左表全部记录；<b>右外连接</b>保留右表全部记录；<b>全外连接</b>保留左右两表所有不匹配记录（MySQL 不直接支持 FULL OUTER JOIN）；<b>交叉连接</b>即笛卡尔积。</p>
      `,
      advanced: `
        <h3>计算题的固定顺序</h3>
        <p><b>按表达式从内到外：</b>先做自然连接 → 再做选择 σ → 最后做投影 Π。投影只选列并去重；不要把后面连接还要用的列提前投影掉。</p>
        <div class="trap"><b>易错 1：</b>投影忘记去重。关系是集合，重复元组只保留一份。</div>
        <div class="trap"><b>易错 2：</b>自然连接不是任意等值连接，它按“同名属性”匹配，并把同名列合并为一列。</div>
        <div class="trap"><b>易错 3：</b>差运算有方向：R−S 是“在 R 中但不在 S 中”，与 S−R 不同。</div>
        <div class="example"><b>小例子：</b>R={(1,2),(2,3)}，S={(2,3),(3,4)}。R−S={(1,2)}，R∩S={(2,3)}。</div>
        <p class="callout"><b>口诀：</b>先连后选再投影，投影一定去重；并交差先看结构是否相容。</p>
      `,
      quiz: [
        { id: "m2q1", q: "投影运算会去掉重复行。", options: ["正确", "错误"], answer: 0, explain: "关系是集合，投影后若出现重复元组，只保留一份。" },
        { id: "m2q2", q: "自然连接依据什么匹配两个关系？", options: ["任意同名属性等值", "同名属性等值并合并同名列", "主键相等", "任意列"], answer: 1, explain: "自然连接按同名属性做等值匹配，并把同名列合并成一列。" },
        { id: "m2q3", q: "R={(1,2),(2,3)}，S={(2,3),(3,4)}，则 R−S 等于？", options: ["{(1,2)}", "{(3,4)}", "{(1,2),(3,4)}", "空集"], answer: 0, explain: "R−S 保留在 R 中但不在 S 中的元组，只有 (1,2)。" },
        { id: "m2q4", q: "先投影再连接，总是等价于先连接再投影。", options: ["正确", "错误"], answer: 1, explain: "提前投影可能把连接还要用的列丢掉，不能想当然交换顺序。" },
        { id: "m2q5", q: "ΠA,E(σD=4(S⋈T)) 的执行顺序是？", options: ["投影 → 选择 → 连接", "连接 → 选择 → 投影", "选择 → 投影 → 连接", "连接 → 投影 → 选择"], answer: 1, explain: "按表达式从内到外：先自然连接，再按 D=4 选择，最后投影 A,E 并去重。" }
      ]
    },
    {
      id: 3,
      title: "SQL 数据库操作",
      tag: "20 分操作题",
      time: "25 分钟",
      goal: "掌握 ALTER、SELECT、分组、连接、视图和增删改，避开 SQL 高频错误。",
      basic: `
        <h3>1. SQL 语句分类</h3>
        <p><b>DDL：</b>CREATE、DROP、ALTER；<b>DML：</b>SELECT、INSERT、UPDATE、DELETE；<b>DCL：</b>GRANT、REVOKE。注意 GRANT / REVOKE 是 DCL，不是 DDL 或 DML。</p>

        <h3>2. 改表 ALTER TABLE</h3>
        <p><b>ADD</b> 增加新列；<b>MODIFY</b> 修改列的数据类型或约束（不能改列名）；<b>CHANGE</b> 同时修改列名和数据类型；<b>DROP</b> 删除列；<b>ALTER COLUMN ... SET DEFAULT</b> 设置默认值。</p>

        <h3>3. 查询 SELECT</h3>
        <p>基本格式：SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT ...。<br>聚合函数：COUNT、SUM、AVG、MAX、MIN；分组后筛选用 HAVING。</p>

        <h3>4. 多表连接与视图</h3>
        <p>n 张表至少 n−1 个连接条件；LEFT JOIN 保留左表全部记录；视图是虚表，只保存定义，对应外模式。</p>

        <h3>5. DELETE / TRUNCATE / DROP</h3>
        <p>DELETE 是 DML，逐行删除、记录日志、可回滚；TRUNCATE 是 DDL，整体清空、隐式提交、不能回滚；DROP 删除表本身（结构和数据都删）。</p>
      `,
      advanced: `
        <h3>最容易丢分的 SQL 细节</h3>
        <div class="trap"><b>ALTER：</b>用 MODIFY / CHANGE 重定义列时，原来的 NOT NULL、DEFAULT 必须重新写上，否则会丢。</div>
        <div class="trap"><b>分组：</b>WHERE 不能直接对聚合结果筛选；聚合结果筛选用 HAVING。COUNT(*) 数记录数，COUNT(DISTINCT 列) 数不同取值个数。</div>
        <div class="trap"><b>连接：</b>3 张表要有 2 个连接条件；题目要求 WHERE 方式就不要写 JOIN；要保留左表全部记录用 LEFT JOIN ... ON。</div>
        <div class="trap"><b>空值与范围：</b>判空用 IS NULL，不能写 = NULL；LIKE 模糊匹配；BETWEEN 30 AND 60 含端点；ORDER BY DESC + LIMIT 3 取前三。</div>
        <p class="callout"><b>做题顺序：</b>先写 FROM / JOIN 骨架 → 再补 WHERE → GROUP BY → HAVING → SELECT → ORDER BY / LIMIT。</p>
      `,
      quiz: [
        { id: "m3q1", q: "GRANT / REVOKE 属于 SQL 的哪类语句？", options: ["DDL", "DML", "DCL", "DQL"], answer: 2, explain: "GRANT 授权、REVOKE 收回权限，都是 DCL。" },
        { id: "m3q2", q: "为预约表 MC 的 qty 列补上 NOT NULL 和默认值 1，哪句正确？", options: ["ALTER TABLE MC MODIFY qty int DEFAULT 1;", "ALTER TABLE MC MODIFY qty int NOT NULL DEFAULT 1;", "ALTER TABLE MC CHANGE qty int DEFAULT 1;", "ALTER TABLE MC ADD qty int NOT NULL DEFAULT 1;"], answer: 1, explain: "MODIFY 重定义列时要把 NOT NULL 和 DEFAULT 一起写上。" },
        { id: "m3q3", q: "统计预约次数不少于 2 次的会员，哪句正确？", options: ["SELECT mno, COUNT(*) FROM MC WHERE COUNT(*) >= 2;", "SELECT mno, COUNT(*) FROM MC GROUP BY mno HAVING COUNT(*) >= 2;", "SELECT mno, SUM(qty) FROM MC GROUP BY mno HAVING SUM(qty) >= 2;", "SELECT DISTINCT mno FROM MC WHERE cnt >= 2;"], answer: 1, explain: "按会员分组用 GROUP BY，聚合结果筛选用 HAVING；COUNT(*) 数预约记录数。" },
        { id: "m3q4", q: "3 张表连接，至少需要几个连接条件？", options: ["0 个", "1 个", "2 个", "3 个"], answer: 2, explain: "n 张表至少需要 n−1 个连接条件，3 张表至少 2 个。" },
        { id: "m3q5", q: "TRUNCATE TABLE 的特点是？", options: ["属于 DML，可逐行回滚", "属于 DDL，整体清空且不能回滚", "只删除表结构", "等价于 DELETE FROM 表 WHERE 1=1"], answer: 1, explain: "TRUNCATE 是 DDL，整体清空、隐式提交、不能回滚；DROP 才是删表本身。" }
      ]
    },
    {
      id: 4,
      title: "完整性与安全性",
      tag: "选择判断高频",
      time: "12 分钟",
      goal: "分清三类完整性、完整性与安全性、UNIQUE 与 PRIMARY KEY。",
      basic: `
        <h3>1. 三类完整性</h3>
        <p><b>实体完整性：</b>主码中的属性不能取空值。<br><b>参照完整性：</b>外码的取值必须是所参照关系中主码的值，或者取空值。<br><b>用户定义的完整性：</b>针对具体应用的语义约束，如取值范围、非空、ENUM 限定。</p>

        <h3>2. 完整性 vs 安全性</h3>
        <p><b>完整性</b>防的是“数据”：防止不合语义、不正确的数据进入数据库。<br><b>安全性</b>防的是“人”：防止不合法的用户非法存取、篡改数据。</p>

        <h3>3. UNIQUE 与 PRIMARY KEY</h3>
        <p>两者都保证取值唯一；UNIQUE 允许出现多个 NULL，PRIMARY KEY 不允许 NULL；一张表只能有一个主键，但可以有多个唯一约束。</p>

        <h3>4. 权限控制</h3>
        <p>GRANT 授权、REVOKE 收回权限，属于 DCL。</p>
      `,
      advanced: `
        <div class="trap"><b>易错 1：</b>外码可以为空；主码不能为空。</div>
        <div class="trap"><b>易错 2：</b>“实体完整性”不只是“唯一”，还要求主码非空。</div>
        <div class="trap"><b>易错 3：</b>“禁止未授权用户修改数据”是安全性，“禁止成绩超出 0–100”是完整性。</div>
        <div class="trap"><b>易错 4：</b>UNIQUE 可以有多个 NULL，主键不可以；一张表只能有一个 PRIMARY KEY，但可以有多个 UNIQUE。</div>
        <p class="callout"><b>一句话：</b>完整性管“数据对不对”，安全性管“人有没有权限”。</p>
      `,
      quiz: [
        { id: "m4q1", q: "外码的取值可以为 NULL。", options: ["正确", "错误"], answer: 0, explain: "参照完整性允许外码取所参照关系的主码值，或者取空值。" },
        { id: "m4q2", q: "UNIQUE 列可以出现多个 NULL。", options: ["正确", "错误"], answer: 0, explain: "UNIQUE 允许出现多个 NULL；PRIMARY KEY 不允许 NULL。" },
        { id: "m4q3", q: "防止未授权用户修改成绩，属于？", options: ["实体完整性", "参照完整性", "安全性", "用户定义完整性"], answer: 2, explain: "这是防止非法用户越权访问，属于安全性；成绩范围限制才属于完整性。" },
        { id: "m4q4", q: "一张表可以定义多个主键。", options: ["正确", "错误"], answer: 1, explain: "一张表只能有一个主键，但可以有多个 UNIQUE 约束。" }
      ]
    },
    {
      id: 5,
      title: "关系数据理论（规范化）",
      tag: "综合题必练",
      time: "30 分钟",
      goal: "会求属性闭包、候选键、最小依赖集，能判断 1NF / 2NF / 3NF / BCNF。",
      basic: `
        <h3>1. 函数依赖</h3>
        <p>X→Y 表示 X 决定 Y。<b>部分函数依赖：</b>X 的真子集就能决定 Y；<b>完全函数依赖：</b>X 的任何真子集都不能决定 Y；<b>传递函数依赖：</b>X→Y、Y→Z 且 Y 不能决定 X。</p>

        <h3>2. 闭包与候选键</h3>
        <p>属性闭包 X+：从 X 出发，反复把函数依赖右部能推出的属性并入，直到不再增大。X+ 包含全部属性 → X 是超键；再加“极小”才是候选键。</p>

        <h3>3. 范式判定</h3>
        <p><b>1NF：</b>每个分量都是不可再分的原子值。<br><b>2NF：</b>在 1NF 基础上，消除非主属性对候选键的部分函数依赖。<br><b>3NF：</b>在 2NF 基础上，消除非主属性对候选键的传递函数依赖。<br><b>BCNF：</b>每个决定因素都是超键。</p>

        <h3>4. 最小依赖集与分解</h3>
        <p>Fmin：右部单一化 → 去左部冗余 → 去冗余依赖 → 回代检验。<br>无损连接看能否还原；保持函数依赖看各子模式投影的并集能否推出原 F；两者要分开判断。</p>
      `,
      advanced: `
        <h3>候选键四步法</h3>
        <ol class="steps">
          <li>把属性分为 L（只在左）、R（只在右）、LR（两边都有）、N（两边都没有）。</li>
          <li>L 类和 N 类属性一定包含在任一候选键中。</li>
          <li>用 LR 类属性组合补足，求闭包，看是否等于全集。</li>
          <li>检查极小性：真子集也能推出全集，就不是候选键。</li>
        </ol>

        <h3>例题：复习题 Q22</h3>
        <p>R(A,B,C,D,E)，F={AB→C, C→D, D→E, A→D, AB→D}。</p>
        <p><b>(AB)+ = ABCDE，A+ = ADE；候选键 AB；Fmin = {AB→C, C→D, D→E, A→D}；R 属于 1NF。</b></p>
        <p>原因：非主属性 D 对候选键 AB 存在部分依赖 A→D，所以不满足 2NF，停在 1NF。</p>
        <p class="callout"><b>Fmin 不唯一：</b>只要与原 F 等价，不同写法都可能正确；做完一定回代闭包检验。</p>
      `,
      quiz: [
        { id: "m5q1", q: "若 X+ 包含全部属性，则 X 一定是候选键。", options: ["正确", "错误"], answer: 1, explain: "X+ 包含全集只能说明 X 是超键；候选键还要求极小，不能含多余属性。" },
        { id: "m5q2", q: "Q22 中，(AB)+ 等于？", options: ["AB", "ABCDE", "ADE", "ABCD"], answer: 1, explain: "AB→C 得 C，C→D 得 D，D→E 得 E，所以 (AB)+ = ABCDE。" },
        { id: "m5q3", q: "Q22 的 Fmin 是？", options: ["{AB→C, C→D, D→E, A→D}", "{AB→C, C→D, D→E, A→D, AB→D}", "{AB→C, C→D, D→E}", "{A→C, C→D, D→E, A→D}"], answer: 0, explain: "AB→D 可由 AB→C、C→D 推出，是冗余依赖；其余依赖保留。" },
        { id: "m5q4", q: "Q22 的关系模式 R 属于第几范式？", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 0, explain: "候选键 AB，非主属性 D 对 AB 有部分依赖 A→D，因此不满足 2NF，只属于 1NF。" },
        { id: "m5q5", q: "无损连接分解一定保持函数依赖。", options: ["正确", "错误"], answer: 1, explain: "无损连接与保持函数依赖是两个独立条件，不能互相推出，要分开判断。" }
      ]
    },
    {
      id: 6,
      title: "数据库设计",
      tag: "E-R 图必练",
      time: "15 分钟",
      goal: "掌握设计六阶段、E-R 图画法、m:n 联系转换，能画出会员—课程—预约的 E-R 图。",
      basic: `
        <h3>1. 数据库设计六阶段</h3>
        <p>需求分析 → 概念结构设计 → 逻辑结构设计 → 物理设计 → 数据库实施 → 数据库运行和维护。</p>

        <h3>2. 各阶段主要工作</h3>
        <p>需求分析：收集用户需求、编制数据字典和数据流图；概念设计：建立独立于 DBMS 的 E-R 模型；逻辑设计：把 E-R 模型转换成关系模式并规范化；物理设计：确定存储结构、存取路径、建立聚簇索引。</p>

        <h3>3. E-R 图画法</h3>
        <p>实体用矩形，属性用椭圆，联系用菱形，主键属性加下划线，联系类型标注 1:1、1:n、m:n。m:n 联系转换为关系模式时，要单独生成一个关系，包含两端实体的主码以及联系自身的属性。</p>

        <h3>4. 局部 E-R 图合并冲突</h3>
        <p>属性冲突、命名冲突、结构冲突、冗余冲突。</p>
      `,
      advanced: `
        <h3>本题库的 E-R 图</h3>
        <div class="kv-grid">
          <div class="kv"><b>会员（实体）</b>会员编号（主键）、姓名、手机号、会员等级。</div>
          <div class="kv"><b>课程（实体）</b>课程编号（主键）、课程名称、课时费、课程类别、剩余名额。</div>
          <div class="kv"><b>预约（m:n 联系）</b>联系属性：预约编号、预约日期、预约课时。</div>
        </div>
        <p><b>关键：</b>“预约表 MC”不是第三个实体，而是“会员”和“课程”之间的 m:n 联系；mno、cno 是外码，不重复画成联系属性。</p>
        <div class="trap"><b>易错：</b>漏画联系属性；属性与 M / C 表字段对不上；主键忘记下划线；忘记标 m:n。</div>
      `,
      quiz: [
        { id: "m6q1", q: "数据库设计六阶段中，概念结构设计在逻辑结构设计之前。", options: ["正确", "错误"], answer: 0, explain: "顺序是需求分析 → 概念结构设计 → 逻辑结构设计 → 物理设计 → 实施 → 运行维护。" },
        { id: "m6q2", q: "m:n 联系转换为关系模式时，需要单独生成一个关系。", options: ["正确", "错误"], answer: 0, explain: "多对多联系要单独成关系，属性包括两端实体主码和联系自身属性。" },
        { id: "m6q3", q: "E-R 图中，预约表 MC 应该画成一个独立实体。", options: ["正确", "错误"], answer: 1, explain: "MC 是会员与课程之间的 m:n 联系，不是第三个实体。" },
        { id: "m6q4", q: "同一对象在一处作实体、另一处作属性，属于哪种冲突？", options: ["属性冲突", "命名冲突", "结构冲突", "冗余冲突"], answer: 2, explain: "同一对象在不同局部 E-R 图中表达方式不一致，属于结构冲突。" },
        { id: "m6q5", q: "m:n 联系转换后的关系，属性通常包括？", options: ["两端实体主码 + 联系属性", "只包括两端主码", "只包括联系属性", "任选一个主码"], answer: 0, explain: "m:n 联系单独成关系，包含两端实体主码以及联系自身的属性。" }
      ]
    },
    {
      id: 7,
      title: "事务与并发控制",
      tag: "选择判断高频",
      time: "15 分钟",
      goal: "掌握 ACID、三类数据不一致、S/X 锁相容规则、死锁与封锁粒度。",
      basic: `
        <h3>1. 事务 ACID</h3>
        <p><b>原子性：</b>要么全做，要么全不做。<br><b>一致性：</b>从一个一致性状态到另一个一致性状态。<br><b>隔离性：</b>并发事务之间互不干扰。<br><b>持久性：</b>提交后即使系统崩溃也不丢失。</p>

        <h3>2. 三类数据不一致</h3>
        <p><b>丢失修改：</b>后提交的事务覆盖了先提交事务的修改。<br><b>不可重复读：</b>同一事务两次读同一数据得到不同结果。<br><b>读“脏”数据：</b>读到了别的事务尚未提交、随后被回滚的数据。</p>

        <h3>3. 封锁</h3>
        <p>共享锁 S（读锁）、排他锁 X（写锁）。相容规则：S 与 S 相容；S 与 X 不相容；X 与 X 不相容。</p>

        <h3>4. 死锁与封锁粒度</h3>
        <p>死锁：多个事务相互等待对方释放锁。预防：一次封锁法、顺序封锁法；诊断与解除：超时法、等待图法。粒度越大，加锁对象越少、开销越小，但并发度越低。</p>
      `,
      advanced: `
        <div class="trap"><b>判断“读脏数据”：</b>读到别人“未提交、随后回滚”的数据，才是脏读。</div>
        <div class="trap"><b>判断“不可重复读”：</b>同一事务内两次读同一数据，结果不同。</div>
        <div class="trap"><b>S/X 相容：</b>S-S 可以；S-X、X-X 不可以。</div>
        <div class="trap"><b>粒度：</b>大粒度 = 少加锁、低开销、低并发；小粒度 = 多加锁、高开销、高并发。</div>
        <p class="callout"><b>记忆：</b>原子全或零，一致状态稳，隔离不干扰，持久崩不丢。</p>
      `,
      quiz: [
        { id: "m7q1", q: "事务提交后即使系统崩溃也不丢失，体现了持久性。", options: ["正确", "错误"], answer: 0, explain: "持久性指事务一旦提交，对数据库的修改就永久保存。" },
        { id: "m7q2", q: "S 锁与 X 锁相容。", options: ["正确", "错误"], answer: 1, explain: "S-S 相容；S-X、X-X 不相容。" },
        { id: "m7q3", q: "一次封锁法、顺序封锁法属于死锁的？", options: ["预防", "诊断", "解除", "恢复"], answer: 0, explain: "一次封锁法、顺序封锁法是预防死锁；超时法、等待图法用于诊断与解除。" },
        { id: "m7q4", q: "封锁粒度越大，并发度越低，系统开销越小。", options: ["正确", "错误"], answer: 0, explain: "粒度越大，加锁对象越少、开销越小，但并发度越低。" },
        { id: "m7q5", q: "读到别的事务尚未提交、随后被回滚的数据，是？", options: ["丢失修改", "不可重复读", "读脏数据", "幻读"], answer: 2, explain: "这是读“脏”数据的定义。" }
      ]
    },
    {
      id: 8,
      title: "数据库恢复技术",
      tag: "判断高频",
      time: "10 分钟",
      goal: "记住先写日志原则、故障种类和恢复的基本原理。",
      basic: `
        <h3>1. 日志与先写日志</h3>
        <p>日志文件记录事务对数据库的更新操作。必须遵循“<b>先写日志文件，后写数据库</b>”原则（Write-Ahead Logging）。</p>

        <h3>2. 故障的种类</h3>
        <p>事务内部的故障、系统故障（软故障）、介质故障（硬故障）、计算机病毒。</p>

        <h3>3. 恢复的基本原理</h3>
        <p>恢复的基本原理是“<b>冗余</b>”：利用备份、日志等冗余信息恢复数据库。</p>
      `,
      advanced: `
        <div class="trap"><b>判断题：</b>“先写数据库，后写日志”是错的；正确顺序是先写日志、后写数据库。</div>
        <div class="trap"><b>故障分类：</b>系统故障是软故障；介质故障是硬故障；事务内部故障只影响该事务；计算机病毒属于故障来源之一。</div>
        <p class="callout"><b>理解即可：</b>事务故障通常撤销该事务；系统故障恢复时重做已提交事务、撤销未提交事务；介质故障需要备份加日志。考试先记清单原话：恢复原理是冗余，WAL 是先日志后数据库。</p>
      `,
      quiz: [
        { id: "m8q1", q: "为保证故障后正确恢复，必须遵循先写日志文件、后写数据库。", options: ["正确", "错误"], answer: 0, explain: "这是先写日志原则（WAL）。" },
        { id: "m8q2", q: "介质故障属于硬故障。", options: ["正确", "错误"], answer: 0, explain: "系统故障是软故障，介质故障是硬故障。" },
        { id: "m8q3", q: "数据库恢复的基本原理是？", options: ["并发", "冗余", "封锁", "隔离"], answer: 1, explain: "恢复的基本原理是冗余，利用备份、日志等冗余信息恢复。" },
        { id: "m8q4", q: "系统故障属于软故障。", options: ["正确", "错误"], answer: 0, explain: "系统故障又称软故障，介质故障又称硬故障。" }
      ]
    },
    {
      id: 9,
      title: "MySQL 编程",
      tag: "代码填空必练",
      time: "25 分钟",
      goal: "能默写触发器、存储过程、函数三套骨架，分清 NEW/OLD、IN/OUT、RETURNS/RETURN。",
      basic: `
        <h3>1. 触发器 TRIGGER</h3>
        <p>CREATE TRIGGER 触发器名 {BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON 表名 FOR EACH ROW ...；触发时机只有 BEFORE 和 AFTER。</p>
        <p>NEW 引用新数据（INSERT、UPDATE 可用）；OLD 引用旧数据（UPDATE、DELETE 可用）。INSERT 触发器不能用 OLD；DELETE 触发器不能用 NEW。</p>

        <h3>2. 存储过程 PROCEDURE</h3>
        <p>参数 IN 传入、OUT 传出、INOUT 既可传入又可传出；局部变量用 DECLARE 声明；调用用 CALL。</p>

        <h3>3. 自定义函数 FUNCTION</h3>
        <p>CREATE FUNCTION 名(参数) RETURNS 类型 [特性] BEGIN ... RETURN 值; END。MySQL 8 开启 binlog 时，通常要声明 DETERMINISTIC、NO SQL 或 READS SQL DATA 之一。</p>

        <h3>4. 游标与 DELIMITER</h3>
        <p>游标：DECLARE 声明 → OPEN 打开 → FETCH 逐行取数 → CLOSE 关闭。创建触发器、存储过程、函数时，用 DELIMITER // 临时改变语句结束符，创建完改回 ;。</p>
      `,
      advanced: `
        <h3>三套必会骨架</h3>
        <pre class="sql">-- 触发器
CREATE TRIGGER tr_seat_dec AFTER INSERT ON MC
FOR EACH ROW
BEGIN
  UPDATE C SET remain = remain - 1
  WHERE cno = NEW.cno;
END //

-- 存储过程
CREATE PROCEDURE p_type_count(
  IN v_type varchar(10), OUT total int)
BEGIN
  SELECT COUNT(*) INTO total
  FROM C WHERE ctype = v_type;
END //

-- 函数
CREATE FUNCTION f_course_hours(v_cno char(6))
RETURNS int
READS SQL DATA
BEGIN
  DECLARE total int;
  SELECT SUM(qty) INTO total
  FROM MC WHERE cno = v_cno;
  RETURN total;
END //</pre>
        <div class="trap"><b>易错：</b>触发器自动执行，不用 CALL；存储过程用 CALL；函数用 RETURNS 声明返回类型，函数体内用 RETURN 返回值；过程用 SELECT ... INTO 给 OUT 参数赋值。</div>
      `,
      quiz: [
        { id: "m9q1", q: "INSERT 触发器中可以使用 OLD。", options: ["正确", "错误"], answer: 1, explain: "INSERT 只有 NEW，没有 OLD；DELETE 只有 OLD，没有 NEW；UPDATE 两者都有。" },
        { id: "m9q2", q: "存储过程的输出参数用哪个关键字？", options: ["IN", "OUT", "INOUT", "RETURNS"], answer: 1, explain: "OUT 是输出参数；IN 是输入；INOUT 既可传入又可传出。" },
        { id: "m9q3", q: "自定义函数声明返回类型用？", options: ["RETURN", "RETURNS", "OUT", "CALL"], answer: 1, explain: "CREATE FUNCTION ... RETURNS 类型；函数体内用 RETURN 返回值。" },
        { id: "m9q4", q: "调用存储过程用？", options: ["EXEC", "CALL", "RUN", "SELECT"], answer: 1, explain: "存储过程用 CALL 调用；触发器自动执行。" },
        { id: "m9q5", q: "DELIMITER 的作用是？", options: ["临时改变语句结束符", "定义游标", "声明变量", "打开事务"], answer: 0, explain: "创建触发器、存储过程、函数时常用 DELIMITER // 临时改结束符，创建完再改回 ;。" }
      ]
    },
    {
      id: 10,
      title: "存储引擎与其他",
      tag: "选择判断识记",
      time: "10 分钟",
      goal: "分清 InnoDB 与 MyISAM、关系型与 NoSQL，记住常用日期函数。",
      basic: `
        <h3>1. InnoDB 与 MyISAM</h3>
        <p><b>InnoDB：</b>支持事务、行级锁、外键，是 MySQL 5.5 之后的默认引擎。<br><b>MyISAM：</b>不支持事务、只支持表级锁，但查询和插入速度快。</p>

        <h3>2. NoSQL</h3>
        <p>不使用关系模型、不保证 ACID，以键值 / 文档 / 列族 / 图等方式组织数据；典型产品 Redis、MongoDB。Oracle、MySQL、SQL Server、PostgreSQL、SQLite 都属于关系型数据库。</p>

        <h3>3. 常用日期函数</h3>
        <p>NOW() 当前日期 + 时间；CURDATE() 当前日期；CURTIME() 当前时间。</p>
      `,
      advanced: `
        <div class="trap"><b>易错：</b>MyISAM 不支持事务，只支持表级锁；InnoDB 支持事务、行级锁、外键。</div>
        <div class="trap"><b>NoSQL：</b>不是“不需要 SQL 的关系库”，而是“不使用关系模型”的数据库；通常不保证 ACID。</div>
        <p class="callout"><b>选择题：</b>看到 Redis、MongoDB 选 NoSQL；看到 Oracle、MySQL、SQL Server、PostgreSQL、SQLite 选关系型。</p>
      `,
      quiz: [
        { id: "m10q1", q: "MyISAM 支持事务。", options: ["正确", "错误"], answer: 1, explain: "MyISAM 不支持事务，只支持表级锁；InnoDB 支持事务。" },
        { id: "m10q2", q: "InnoDB 支持行级锁和外键。", options: ["正确", "错误"], answer: 0, explain: "InnoDB 支持事务、行级锁和外键。" },
        { id: "m10q3", q: "下列哪个是 NoSQL 数据库？", options: ["Oracle", "MySQL", "MongoDB", "PostgreSQL"], answer: 2, explain: "MongoDB 是文档型 NoSQL；其余都是关系型数据库。" },
        { id: "m10q4", q: "CURDATE() 返回当前日期。", options: ["正确", "错误"], answer: 0, explain: "CURDATE() 返回当前日期；CURTIME() 返回当前时间；NOW() 返回日期加时间。" },
        { id: "m10q5", q: "MySQL 5.5 之后的默认存储引擎是？", options: ["MyISAM", "InnoDB", "Memory", "CSV"], answer: 1, explain: "InnoDB 是 MySQL 5.5 之后的默认存储引擎。" }
      ]
    }
  ];

  const EXAM_A = [
    { id: "a1", q: "关于 DB、DBMS、DBS 的关系，正确的是？", options: ["DBS ⊃ DB + DBMS", "DBMS ⊃ DBS + DB", "DB ⊃ DBMS + DBS", "三者互不包含"], answer: 0, explain: "DBS 是引入数据库后的整个计算机系统，包括 DB、DBMS、应用程序和人员等。" },
    { id: "a2", q: "关系代数中，Π 运算的作用是？", options: ["按条件选行并去重", "选取若干列并去重", "按条件连接两个关系", "做笛卡尔积"], answer: 1, explain: "Π 是投影，选列并去掉重复行；σ 是选择，按条件筛行。" },
    { id: "a3", q: "GRANT 和 REVOKE 属于 SQL 的哪类语句？", options: ["DDL", "DML", "DCL", "DQL"], answer: 2, explain: "GRANT 授权、REVOKE 收回权限，都是 DCL。" },
    { id: "a4", q: "关于 UNIQUE 和 PRIMARY KEY，正确的是？", options: ["二者都不允许 NULL", "UNIQUE 允许多个 NULL，主键不允许 NULL", "主键允许 NULL", "一张表只能有一个 UNIQUE"], answer: 1, explain: "UNIQUE 允许出现多个 NULL；PRIMARY KEY 不允许 NULL；一张表只能有一个主键，但可以有多个 UNIQUE。" },
    { id: "a5", q: "若 X+ 包含全部属性，则 X 是？", options: ["一定是候选键", "是超键，但不一定是候选键", "不可能是键", "一定是主键"], answer: 1, explain: "X+ 包含全集只说明 X 是超键；还要检查极小性，才是候选键。" },
    { id: "a6", q: "m:n 联系转换为关系模式时，正确做法是？", options: ["合并到任一端实体", "单独生成关系，含两端主码和联系属性", "只保留一端主码", "不转换"], answer: 1, explain: "m:n 联系要单独成关系，属性包括两端实体主码和联系自身属性。" },
    { id: "a7", q: "读到别的事务尚未提交、随后被回滚的数据，称为？", options: ["丢失修改", "不可重复读", "读脏数据", "幻读"], answer: 2, explain: "这是读“脏”数据的定义。" },
    { id: "a8", q: "为保证故障后能正确恢复，日志与数据库的写入顺序是？", options: ["先写数据库，后写日志", "先写日志，后写数据库", "同时写", "顺序任意"], answer: 1, explain: "先写日志文件、后写数据库，即 Write-Ahead Logging。" },
    { id: "a9", q: "在 INSERT 触发器中，可以引用的是？", options: ["OLD", "NEW", "二者都可", "二者都不可"], answer: 1, explain: "INSERT 只有 NEW；DELETE 只有 OLD；UPDATE 两者都有。" },
    { id: "a10", q: "关于 MyISAM，正确的是？", options: ["支持事务", "支持行级锁", "只支持表级锁", "支持外键"], answer: 2, explain: "MyISAM 不支持事务、只支持表级锁；InnoDB 支持事务、行级锁、外键。" }
  ];

  const EXAM_C = [
    { id: "c1", q: "把会员表 M 的 phone 列由 varchar(20) 改为定长 char(11)。", hint: "用 ALTER TABLE ... MODIFY 或 CHANGE。", answer: "ALTER TABLE M MODIFY phone char(11);" },
    { id: "c2", q: "为预约表 MC 的 qty 列补上 NOT NULL 和默认值 1。", hint: "MODIFY 重定义时要把 NOT NULL 一起写上。", answer: "ALTER TABLE MC MODIFY qty int NOT NULL DEFAULT 1;" },
    { id: "c3", q: "统计预约次数不少于 2 次的会员，输出会员编号与累计预约次数。", hint: "按 mno 分组，用 HAVING 筛聚合结果。", answer: "SELECT mno, COUNT(*) FROM MC GROUP BY mno HAVING COUNT(*) >= 2;" },
    { id: "c4", q: "查询预约过“动感单车”且会员等级为“金卡会员”的会员姓名与预约日期，要求显式写出三张表的关联条件，不用嵌套查询。", hint: "M、MC、C 三张表，至少两个连接条件。", answer: "SELECT M.mname, MC.rdate\nFROM M\nJOIN MC ON M.mno = MC.mno\nJOIN C ON MC.cno = C.cno\nWHERE C.cname = '动感单车'\n  AND M.level = '金卡会员';" },
    { id: "c5", q: "创建视图 v_gold，内容为“金卡会员”的全部信息。", hint: "CREATE VIEW ... AS SELECT ...。", answer: "CREATE VIEW v_gold AS SELECT * FROM M WHERE level = '金卡会员';" },
    { id: "c6", q: "把名称为“有氧操”的课程课时费改为 42.00 元。", hint: "UPDATE 表 SET 列 = 值 WHERE 条件。", answer: "UPDATE C SET price = 42.00 WHERE cname = '有氧操';" },
    { id: "c7", q: "删除会员表 M 中会员编号为“M008”的会员记录。", hint: "DELETE FROM 表 WHERE 条件。", answer: "DELETE FROM M WHERE mno = 'M008';" }
  ];

