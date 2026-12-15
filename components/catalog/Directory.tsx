"use client";
import { useState, useRef, useEffect } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Preview } from "./Preview";
import { collection } from "./collection";

function matches(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return collection
    .map((group) => ({
      ...group,
      items: group.items.filter(([title, copy]) => {
        const text = [group.name, group.heading, group.path, title, copy]
          .join(" ")
          .toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((group) => group.items.length > 0);
}

export function Directory() {
  const [term, search] = useState("");
  const [active, setActive] = useState(collection[0].id);
  const input = useRef<HTMLInputElement>(null);
  const groups = matches(term);
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  useEffect(() => {
    function highlight() {
      const visible = Array.from(
        document.querySelectorAll<HTMLElement>(".guideSection"),
      );
      const section =
        visible
          .filter(
            (item) =>
              item.getBoundingClientRect().top <= window.innerHeight * 0.32,
          )
          .pop() ?? visible[0];
      if (section) setActive(section.id);
    }
    highlight();
    window.addEventListener("scroll", highlight, { passive: true });
    window.addEventListener("resize", highlight);
    return () => {
      window.removeEventListener("scroll", highlight);
      window.removeEventListener("resize", highlight);
    };
  }, [term]);
  function clear() {
    search("");
    input.current?.focus();
  }
  return (
    <div className="wrap browserGuide">
      <div className="findTool">
        <div className="searchBox">
          <Search aria-hidden size={22} />
          <input
            aria-label="Search features"
            ref={input}
            type="text"
            placeholder="Find a tool, like OCR or PDF"
            value={term}
            onChange={(event) => search(event.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") clear();
            }}
          />
          {term && (
            <button aria-label="Clear search" onClick={clear}>
              <X size={18} />
            </button>
          )}
        </div>
        <span role="status">
          {term.trim()
            ? count + " matching " + (count === 1 ? "feature" : "features")
            : groups.length + " categories"}
        </span>
      </div>
      {count === 0 ? (
        <div className="nothing">
          <h2>No matching tools.</h2>
          <button className="watch" onClick={clear}>
            Show all features
          </button>
        </div>
      ) : (
        <div className="catalogLayout">
          <aside aria-label="Feature categories">
            {groups.map(({ name, id, icon: Icon }) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
              >
                <Icon size={17} aria-hidden />
                {name}
              </a>
            ))}
            <Link className="guideTry" href="/#features">
              See it in action
              <ArrowUpRight size={16} />
            </Link>
          </aside>
          <div className="sections">
            {groups.map(({ id, name, heading, path, icon: Icon, items }) => (
              <section id={id} className="guideSection" key={id}>
                <div className="guideLabel">
                  <i>
                    <Icon size={21} />
                  </i>
                  {name}
                </div>
                <h2>{heading}</h2>
                <p>{path}</p>
                {!term.trim() && <Preview section={id} />}
                <dl>
                  {items.map(([title, description]) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{description}</dd>
                    </div>
                  ))}
                </dl>
                <a className="backIndex" href="#top">
                  Back to categories ↑
                </a>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
