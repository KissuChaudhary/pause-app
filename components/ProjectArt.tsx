import type { Project } from "./projects";
import { AppIcon } from "./Marks";

const surfaces = ["editor", "website", "design", "chat", "paper", "portal"];

function Study({ id }: { id: number }) {
  if (id === 3) return <strong>Lab meeting · 11 AM</strong>;
  if (id === 4)
    return (
      <div className="people">
        <span>KM</span>
        <span>JJ</span>
        <span>RL</span>
        <span>AL</span>
      </div>
    );
  if (id === 5)
    return (
      <div className="pageProof">
        <strong>Meeting notes</strong>
        <p>• Confirm sample size</p>
        <p>• Share draft with the team</p>
      </div>
    );
  return (
    <div className="pageProof">
      <strong>{["Study A", "Study B", "Draft findings"][id]}</strong>
      <div className="textLines" />
      <div className="barChart">
        {[30, 45, 37, 62, 54, 79].map((h, i) => (
          <i key={i} style={{ height: h }} />
        ))}
      </div>
      <div className="textLines" />
    </div>
  );
}
function Design({ id }: { id: number }) {
  if (id === 3) return <strong>Brief · Valley identity</strong>;
  if (id === 2)
    return (
      <div className="mockFiles">
        <AppIcon id={6} />
        Print
        <AppIcon id={6} />
        Web
      </div>
    );
  return (
    <div className={"artProof art" + id}>
      <strong>{id === 1 ? "Mood" : "Valley®"}</strong>
      <span>
        {id === 0 ? "Wordmark" : id === 5 ? "Print proof" : "Spring 26"}
      </span>
    </div>
  );
}
export function ProjectArt({
  project,
  away,
}: {
  project: Project;
  away: (id: number) => boolean;
}) {
  return (
    <>
      {project.apps.map((name, id) => (
        <div
          key={id}
          className={"pane altPane " + surfaces[id]}
          data-away={away(id)}
        >
          <div className="chromeBar">
            <AppIcon id={project.icons[id]} />
            {name}
          </div>
          {project.task === "research" ? <Study id={id} /> : <Design id={id} />}
        </div>
      ))}
    </>
  );
}
