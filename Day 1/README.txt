Q1 What’s npm? And how to use it to install packages locally or globally? 

Solution: Npm is a node package manager يعني دة بيساعدني ان اجيب مكتبات واستعملها بدل ما اكتب الحاجة اللي انا عايزها من الصفر 
و ال NPm بيتكون من 3 حاجات وهي 

1:registry 
2:CLI 
3:local storage 
وعشان اسطبهم عندي فيه تسطيب محلي وعالمي 
اولا Locally ودة بستخدمة في المشروع اللي انا شغال علية بس مش علي الجهاز كلة 

اما Globally 
بتشتغل او بتسطب علب ال جهاز كلة 

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q2 What is Node.js, and how is it different from a browser JavaScript runtime? 

ال Node عبارة عن انها بتخلي ال js تشتغل برة ال browser ودة بيجمع ما بين ال v8 engine ومكتبات ال C,C++ واسمها libuv 
و ال Libuv دي اللي بتشغل ال Async زي ال API 

اما ال Browser runtime ده جيفاسكريبت بتكون داخل المتصفح 

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q3Why is Node.js single-threaded, and how does it handle concurrency? 

Node.js مبني على V8 Engine نفس محرك جافاسكربت اللي في Chrome

جافاسكربت من الأساس لغة Single-threaded، يعني عندها main thread واحد بس ينفذ الكود

ده معمول كده علشان يبقى سهل وبسيط مافيش مشاكل الـ multi-thread زي race conditions والـ deadlocks

أي حاجة بتحصل (زي request من user أو قراءة ملف) بتتسجل في event loop

الـ event loop بيشوف هل فيه حاجة تخلصت؟ لو آه، يشغل الـ callback بتاعها
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
Q4What is the event loop in Node.js, and why is it important? 

الـ Event Loop هو قلب Node.js

هو المسئول عن إدارة كل العمليات asynchronous زي I/O, timers, network requests
من غيره Node.js كان هيقف على كل عملية لحد ما تخلص (زي لغات تقليدية)

السبب إن Node.js يقدر يتعامل مع آلاف الطلبات في نفس الوقت من غير ما يحتاج threads كتير

بيخلي الكود Non-blocking  السيرفر سريع وخفيف


//////////////////////////////////////////////////////////////////////////////////////////////////////////
Q5Explain the difference between blocking and non-blocking code in Node.js
Blocking Code
الكود "بيوقف" التنفيذ لحد ما العملية تخلص
مفيش سطر بعده هيتنفذ غير لما يخلص.
بيستهلك الـ thread الوحيد بتاع Node.js



Non-Blocking Code 
العملية بتتعمل في الخلفية (async).
الكود اللي بعدها بيتنفذ عادي، ولما العملية تخلص بيرجع callback

بيسمح لـ Node.js يتعامل مع آلاف الطلبات في نفس الوقت


/////////////////////////////////////////////////////////////////////////////////////////////////////////



Q6What is the role of the V8 engine in Node.js 

V8 هو محرك JavaScript (Engine) معمول من Google ومكتوب بـ C++

بيستخدم في Chrome browser لتشغيل الـ JavaScript جوه المتصفح

Node.js أخد نفس المحرك (V8) وركّبه مع حاجات تانية زي libuv علشان يشغل JavaScript برّه المتصفح (يعني على السيرفر أو الكمبيوتر العادي)

Node.js نفسه مش Engine، هو بيستخدم V8 Engine لتشغيل JavaScript.

V8 هو العقل اللي بيحوّل الكود من JS إلى Machine Code.

Node.js بيضيف فوق V8 حاجات تانية (زي الـ Event Loop و libuv) علشان يوفر APIs للسيرفر، زي fs, http, net 
//////////////////////////////////////////////////////////////////////////////////////////////////



Q7What’s the difference between CommonJS (require) and ES Modules (import) in Node.js? 

CommonJS (CJS)

هو النظام القديم اللي Node.js اعتمد عليه من البداية

بيستخدم require علشان تعمل استيراد، و module.exports علشان تعمل تصدير

بيتحمّل (load) synchronously (يعني الكود بيتحمّل في وقت التنفيذ بشكل متزامن)


ES Modules (ESM)

ده هو المعيار الحديث في JavaScript (اتضاف رسميًا في ES6)

بيستخدم import و export.

بيتحمّل (load) asynchronously (يعني ممكن يشتغل مع الـ event loop بشكل غير متزامن)

مدعوم في المتصفحات وكمان بقى مدعوم في Node.js (من الإصدار 12 وما فوق)


///////////////////////////////////////////////////////////////////////////////////////

Q8Explain what package.json is and why it is important. 

How do you create a custom module in Node.js and export 





package.json هو ملف الإعدادات الرئيسي لأي مشروع Node.js.
بيشتغل كـ "خريطة" للمشروع: بيعرف المشروع نفسه وإيه الـ dependencies (المكتبات اللي محتاجها)

اسم المشروع (name)

الإصدار (version)

الوصف (description)

الملف الرئيسي للتشغيل (main)

الأوامر/السكربتات (scripts)  زي تشغيل السيرفر

الـ dependencies ← الحاجات اللي المشروع محتاج يسطبها علشان يشتغل

الـ devDependencies ← الحاجات اللي بنستخدمها في التطوير بس (مش في التشغيل الفعلي)

من غيره، المشروع مالوش تعريف أو معلومات واضحة.

بيسهل تثبيت كل المكتبات (ممكن تعمل npm install بس، فيسطبلك كل اللي محتاجه)

بيساعد المطورين التانيين يفهموا مشروعك بسرعة

package.json = البطاقة الشخصية للمشروع + قائمة المكاتب اللي بيستخدمها

Custom Module = ملف بتكتب فيه كودك وتعمله export باستخدام module.exports، وتستدعيه باستخدام require




