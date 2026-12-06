import { homelab, profile } from "../constants/portfolio";
import { projectPath } from "../site";
import { ButtonLink } from "./ui/Button";
import Icon from "./ui/Icon";
import NotePanel from "./ui/NotePanel";

export default function AboutPage() {
  return (
    <div id="about" className="about-page shell">
      <section className="about-section" aria-labelledby="about-title">
        <div className="about-main">
          <h1 id="about-title">
            Developer by trade.
            <br />
            <span>Curious by default.</span>
          </h1>
          <p>
            I’m {profile.name}, a full-stack developer based in {profile.location}. I build web apps with C# and .NET, and I like seeing them through from the interface to the server they run on.
          </p>
          <p>
            At Engini, I built reusable Blazor components and took features through testing and release. On contract work, I’ve worked on payments, authentication, and API performance.
          </p>
          <p>
            Outside work, I build FPV drones, 3D-print prototypes, and experiment with embedded systems. I also run a <a className="inline-link" href={projectPath(homelab)}>homelab</a> where I self-host services and try out deployment setups.
          </p>
          <ButtonLink href="/experience/" variant="text" endIcon="arrow_outward">
            A closer look at my experience
          </ButtonLink>
        </div>
        <NotePanel
          className="about-notes"
          label="workbench.json"
          headerEnd={<Icon name="code" size={14} />}
          footer={(
            <>
              <span>
                Always curious
              </span>
              <span>
                UTF-8 <Icon name="check" size={12} />
              </span>
            </>
          )}
        >
          <div className="note-body">
            <div>
              <span>1</span>
              <code>
                <i>const</i> workbench = {"{"}
              </code>
            </div>
            <div>
              <span>2</span>
              <code>
                {" "}
                location: <em>&quot;Tbilisi&quot;</em>,
              </code>
            </div>
            <div>
              <span>3</span>
              <code>
                {" "}
                build: <em>&quot;FPV drones&quot;</em>,
              </code>
            </div>
            <div>
              <span>4</span>
              <code>
                {" "}
                print: <em>&quot;3D prototypes&quot;</em>,
              </code>
            </div>
            <div>
              <span>5</span>
              <code>
                {" "}
                host: <em>&quot;Homelab services&quot;</em>,
              </code>
            </div>
            <div>
              <span>6</span>
              <code>
                {" "}
                tinker: <em>&quot;Embedded systems&quot;</em>
              </code>
            </div>
            <div>
              <span>7</span>
              <code>{"};"}</code>
            </div>
            <div className="note-comment">
              <span>8</span>
              <code>{"// Always a work in progress."}</code>
            </div>
          </div>
        </NotePanel>
      </section>
    </div>
  );
}
