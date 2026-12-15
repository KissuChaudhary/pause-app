import { Questions } from "./Questions";
export function Guide() {
  return (
    <>
      <div className="keyArea">
        <div className="wrap">
          <h2>
            Keep your hands <br />
            on the keys<span>.</span>
          </h2>
          <div className="bindings">
            {[
              ["Command Studio", "K"],
              ["Mute microphone", "M"],
              ["New context cue", "C"],
              ["Pause windows", "P"],
              ["Review your return", "R"],
              ["See parked projects", "D"],
              ["Bring back all", "Shift R"],
            ].map(([title, suffix]) => (
              <div key={title}>
                {title}
                <span>
                  {["Ctrl", "Alt", ...suffix.split(" ")].map((k) => (
                    <kbd key={k}>{k}</kbd>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Questions />
    </>
  );
}
