import Image from "next/image";
import Button from "./Button";
import { arr } from "./data/db";

export default function Home() {
  return (
    <Button arr = {arr}/>
  );
}
