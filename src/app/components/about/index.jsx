import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";
import Education from "./education";
import { Expriance, Expriance1 } from "./experiance";
import { Expriance2 } from "./experiance";
import { Expriance3 } from "./experiance";

import Tech from "./tech";

const AboutDetails = () => {
  return (
    <section className="py-20  w-full ">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h2 className="text-xl md:text-2xl text-left w-full capitalize text-accent font-semibold">
            Software Engineer
          </h2>

          <p className="font-light text-xl sm:text-sm md:text-lg text-gray-200">
            Software Engineer with experience building mobile applications and
            dynamic, responsive web applications using Next.js, React.js,
            Flutter, Angular, Express.js, PostgreSQL and Node.js. Skilled in
            JavaScript, Dart, and TypeScript, with a strong focus on delivering
            high-quality, maintainable code.
          </p>

          <p className="font-light text-xl sm:text-sm md:text-lg text-gray-200">
            Passionate about learning and contributing to collaborative teams.
            Experienced in building modern web and mobile applications with a
            strong focus on clean, maintainable code and responsive design.
            Always eager to explore new technologies and help shape the future.
          </p>
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            5+ <sub className="font-semibold text-base">clients</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            2 <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout>
        {/* <ItemLayout className={'col-span-full text-accent '}>
        <p className="font-semibold w-full text-center justify-center h-0.5
         text-2xl sm:text-3xl">
          Experience
           
          </p>
          
        </ItemLayout> */}

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <Expriance />
        </ItemLayout>
        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <Expriance1 />
        </ItemLayout>
        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <Expriance2 />
        </ItemLayout>
        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <Expriance3 />
        </ItemLayout>
        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <Education />
        </ItemLayout>

        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=react,next,flutter,css,docker,figma,git,github,graphql,html,js,jquery,mongodb,mysql,nextjs,nodejs,npm,postgres,tailwind,threejs,vscode,dart,java,angular`}
            alt="fozia"
            loading="lazy"
          />
        </ItemLayout>
        {/* <ItemLayout className={"col-span-full"}>
          <Tech/>
        </ItemLayout> */}

        <ItemLayout className={"col-span-full md:col-span-6 flex-col "}>
          <p className="font-semibold w-full text-accent text-2xl sm:text-2xl">
            Most Preferred Framework
          </p>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=next,react,flutter,postgresql,mysql,figma,nextjs,nodejs,tailwind,angular`}
            alt="CodeBucks"
            loading="lazy"
          />
        </ItemLayout>

        {/* <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <Link
            href="https://github.com/codebucks27/Nextjs-contentlayer-blog"
            target="_blank"
            className="w-full"
          >
            <img
              className="w-full h-auto"
              src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/pin/?username=codebucks27&repo=Nextjs-contentlayer-blog&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false&description_lines_count=2`}
              alt="CodeBucks"
              loading="lazy"
            />
          </Link>
        </ItemLayout> */}
      </div>
    </section>
  );
};

export default AboutDetails;
