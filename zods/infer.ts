import z, { safeParse } from "zod"

// z.infer
{/**Zod-এ z.infer কী এবং কীভাবে কাজ করে?
সহজ বাংলায় বললে, z.infer ব্যবহার করে Zod Schema থেকে স্বয়ংক্রিয়ভাবে TypeScript Type তৈরি করা যায়।

অর্থাৎ, তুমি একবার Zod Schema লিখবে, সেখান থেকেই TypeScript Type পেয়ে যাবে। আলাদাভাবে Type লিখতে হবে না। */}

const createPost = z.object({
  title: z.string(),
  des: z.string(),
  word: z.number()
})

const makePost: z.infer<typeof createPost> = {
  title: "hello",
  des: "des",
  word: 22
}
console.log(makePost);
