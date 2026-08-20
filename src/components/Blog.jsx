import React from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import SectionLabel from "./SectionLabel.jsx";
import { useInView } from "../hooks/useInView.js";

export default function Blog({ data }) {
  const [ref, inView] = useInView();

  return (
    <section id="blog" className={`section reveal ${inView ? "reveal--in" : ""}`} ref={ref}>
      <SectionLabel index="08" title="blog/" />
      <div className="blog-grid">
        {data.blog.map((post) => {
          const Wrapper = post.url ? "a" : "div";
          const wrapperProps = post.url ? { href: post.url, target: "_blank", rel: "noreferrer" } : {};
          return (
            <Wrapper key={post.title} className="blog-card" {...wrapperProps}>
              <div className="blog-card__head">
                <FileText size={16} />
                <span className="tag tag--dim">{post.tag}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-card__foot">
                <span>{post.date}</span>
                {post.url && (
                  <span className="blog-card__read">
                    read <ArrowUpRight size={13} />
                  </span>
                )}
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
