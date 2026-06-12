"use server"
import { revalidatePath } from "next/cache";
import { arr } from "./data/db";

//server action

export default async function createTodo(text) {
    console.log("text")
    const obj = {
        id: arr.length + 1,
        text: text
    };
    arr.push(obj)
    revalidatePath("/")
}

export async function editTodo(id, text) {
    const index = arr.findIndex((item) => item.id === id);

    let obj = {
        id,
        text
    }
    if (index !== -1) {
        arr.splice(index, 1, obj);
    }
    console.log(arr);
    revalidatePath("/")




}

export async function deleteTodo(id) {
    // index find karna h

    const index = arr.findIndex((item) => item.id === id);
    if (index !== -1) {
        arr.splice(index, 1);
    }
    console.log(arr);
    revalidatePath("/")
}
