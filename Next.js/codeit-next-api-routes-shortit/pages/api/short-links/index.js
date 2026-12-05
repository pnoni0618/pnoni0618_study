import ShortLinks from "@/db/models/ShortLinks";
import dbConnect from "db/dbConnect.ts";

const qrcodes = [
  {
    id: "abc",
    title: "위키피디아 Next.js",
    url: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    id: "def",
    title: "코드잇 자유게시판",
    url: "https://codeit.kr/community/general",
  },
  {
    id: "ghi",
    title: "코드잇 질문답변",
    url: "https://www.codeit.kr/community/questions",
  },
];

export default async function handler(request, response) {
  await dbConnect();
  console.log(ShortLinks);
  if (request.method === "GET") {
    response.status(200).json(qrcodes);
    return;
  }

  if (request.method === "POST") {
    response.status(201).json(request.body);
    return;
  }

  response.status(404).end();
}
