import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "مطور ويب",
          "تقني متخصص في التنمية المعلوماتية",
          "مطور واجهات وتطبيقات ويب",
          "متعلم دائم للتقنيات الحديثة",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
