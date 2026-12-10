import z from "zod"
const name =z.string()
const image=z.string().nullable()
const phone=z.number().optional()
const role=z.string().default("admin")

const myname=name.parse('murad')
const myimage=image.parse('n')
const myphone=phone.parse(+8801787256994)
const myrole=role.parse('')
console.log(myname, myimage, myphone, myrole, "show on normal line");

// cosole data by object
console.log({name:myname,image:myimage,phone:myphone,role:myrole,nok:"show on object"});