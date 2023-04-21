import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const Breadcrumb = ({ categoryFilter, categories }) => {
  const [sections, setSections] = useState([]);
  const router = useRouter();
  const { category, q } = router.query;

  const getRedeableCategory = (indexableName, i) => {
    const result = categories.find((c) => {
      if (c.indexable_filter.toLowerCase() === indexableName.toLowerCase()) {
        return c.translations.name;
      }
      return false;
    });
    return result.translations.name;
  };

  if (!categories) return;

  useEffect(() => {
    if (category) {
      const r = category.split(" > ").map((section, i) => {
        const decodeSting = decodeURIComponent(category);
        let redeablestring;
        if (i === 0) {
          redeablestring = getRedeableCategory(section, i);
          console.log("redeable:   " + redeablestring);
          return { name: redeablestring, link: `/search?category=${encodeURIComponent(section)}` };
        }
        if (i === 1) {
          redeablestring = getRedeableCategory(decodeSting, i);
          return { name: redeablestring, link: `/search?category=${encodeURIComponent(categoryFilter)}` };
        }
        return null;
      }
      );
      return setSections(r);
    }

    if (categoryFilter) {
      const r = categoryFilter.split(" > ").map((section, i) => {
        let redeablestring;
        if (i === 0) {
          redeablestring = getRedeableCategory(section, i);
          return { name: redeablestring, link: `/search?category=${encodeURIComponent(section)}` };
        }
        if (i === 1) {
          redeablestring = getRedeableCategory(categoryFilter, i);
          return { name: redeablestring, link: `/search?category=${encodeURIComponent(categoryFilter)}` };
        }
        return null;
      }
      );
      setSections(r);
    }
  }, [categoryFilter, category, q]);

  useEffect(() => {
    if (q) {
      const redeablestring = decodeURIComponent(q);
      const exist = sections.find((elem) => (elem.name === redeablestring));
      if (!exist) {
        setSections([...sections, { name: redeablestring, link: "#" }]);
      }
    }
  }, [q, sections]);

  if (!sections) return;

  return (
    <nav>
      <ol className="flex text-[#a3a3a3] text-sm last-child:text-black cursor-default flex-wrap ">
        <li className="hover:text-black">
          <Link href="/">Home</Link>
        </li>
        <Separator/>
        <li >
          {sections.length
            ? <div className="">
              <Link className="hover:text-black" href="/search">Busqueda</Link>
              <Separator/>
            </div>
            : <span className="text-black">Busqueda</span>}
        </li>
        {sections.map((section, index) => (
          <li
            key={index}
            className={"hover:text-black"}
          >
            {index === sections.length - 1
              ? (
                <span className="text-black">{section.name}</span>
              )
              : (
                <div className="">
                  <Link href={section.link}>{section.name}</Link>
                  <Separator/>
                </div>
              )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

const Separator = () => (<span className="text-[#a3a3a3] mx-2">/</span>);

export default Breadcrumb;
