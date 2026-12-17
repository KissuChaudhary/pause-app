"use client";
import { useState, useRef, useEffect } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { version } from "../releaseTarget";
import { Preview } from "./Preview";
import { collection, type Group } from "./collection";
import { pillars, badges } from "./pillars";

const sections = pillars.map((pillar) => ({
  name: pillar.name,
  tools: pillar.ids.map((id) => collection.find((g) => g.id === id)!),
}));
const ordered = sections.flatMap((section) => section.tools);
function CategoryLinks({
  groups,
  active,
}: {
  groups: Group[];
  active: string;
}) {
  return (
    <aside aria-label="Feature categories">
      {sections.map(({ name, tools }) => {
        const visible = tools.filter((tool) =>
          groups.some((g) => g.id === tool.id),
        );
        return visible.length ? (
          <div key={name} className="categorySet">
            <h2>{name}</h2>
            {visible.map(({ name, id, icon: Icon }) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
              >
                <Icon size={17} aria-hidden />
                {name}
              </a>
            ))}
          </div>
        ) : null;
      })}
      <Link className="guideTry" href="/#features">
        See it in action <ArrowUpRight size={16} />
      </Link>
    </aside>
  );
}

function matches(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return ordered
    .map((group) => {
      function hit(title: string, copy: string, release: string) {
        const text = [
          group.name,
          group.heading,
          group.path,
          badges[group.id],
          title,
          copy,
          release,
        ]
          .join(" ")
          .toLowerCase();
        return words.every((word) => text.includes(word));
      }
      return {
        ...group,
        items: group.items.filter(([title, copy]) => hit(title, copy, version)),
      };
    })
    .filter((group) => group.items.length > 0);
}

function itemGroups(items: Group["items"], filtered: boolean) {
  const parts: { preview?: string; rows: Group["items"] }[] = [];
  for (const row of items) {
    const preview = filtered ? undefined : row[2];
    if (!parts.length || preview) parts.push({ preview, rows: [] });
    parts[parts.length - 1].rows.push(row);
  }
  return parts;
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
            placeholder="Search Catch, OCR, Dev…"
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
      <p className="guideAvailability">
        Everything here is in Midstep {version}.{" "}
        <Link href="/whats-new">
          Try Midstep <ArrowUpRight size={14} />
        </Link>
      </p>
      {count === 0 ? (
        <div className="nothing">
          <h2>No matching tools.</h2>
          <button className="watch" onClick={clear}>
            Show all features
          </button>
        </div>
      ) : (
        <div className="catalogLayout">
          <CategoryLinks groups={groups} active={active} />
          <div className="sections">
            {groups.map(({ id, name, heading, path, icon: Icon, items }) => (
              <section id={id} className="guideSection" key={id}>
                {/* Keeps earlier /features#<category>-preview links working. */}
                <span id={id + "-preview"} className="anchorAlias" />
                <div className="guideLabel">
                  <i>
                    <Icon size={21} />
                  </i>
                  {name}
                  {badges[id] && (
                    <span className="guideBadge">{badges[id]}</span>
                  )}
                </div>
                <h2>{heading}</h2>
                {items.length > 0 && <p>{path}</p>}
                {!term.trim() && <Preview section={id} />}
                {itemGroups(items, !!term.trim()).map(({ preview, rows }) => (
                  <div key={preview ?? id}>
                    {preview && <Preview section={preview} />}
                    <dl>
                      {rows.map(([title, description]) => (
                        <div key={title}>
                          <dt>{title}</dt>
                          <dd>{description}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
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
