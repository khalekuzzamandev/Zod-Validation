import z, { safeParse } from "zod"

// refine
{/*
Zod - এ refine() কী ?
সহজ বাংলায়, refine() হলো Zod - এর Custom Validation Method।
যখন Zod - এর Built -in Validation দিয়ে কোনো নির্দিষ্ট শর্ত পূরণ করানো যায় না, তখন নিজের মতো করে Validation Logic লেখার জন্য refine() ব্যবহার করা হয়।
*/}

