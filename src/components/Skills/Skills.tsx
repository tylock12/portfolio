import { skills } from "../../data/skills";
import "./Skills.css";

export function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <ul className="skills__groups">
        {skills.map((group) => (
          <li key={group.category} className="skills__group">
            <h3 className="skills__category">{group.category}</h3>
            <ul className="skills__tags">
              {group.items.map((item) => (
                <li key={item} className="skills__tag">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
