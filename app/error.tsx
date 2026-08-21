"use client";

import Link from "next/link";

export default function Error() {
  return (
    <div>
      <div>
        crud, transaction, entity 관계 등 기본적인거
        연습하려고 만든거임. 초반에 에러뜨는건 로그인 안해서 그런건데 proxy 설정해주기 귀찮아서 그냥 error로 처리하고 넘김 ㅅㄱ. 로그인부터 하셈.
      </div>
      <Link href={"login"}>로그인 하러 가기</Link>
    </div>
  );
}
