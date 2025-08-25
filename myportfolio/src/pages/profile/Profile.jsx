import React from "react";
import { FaCode } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks, SiCodechef, SiHackerrank } from "react-icons/si";
import "./Profile.css";

const profiles = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/divyasri93/",
    icon: <SiLeetcode className="profile-icon" />,
    className: "leetcode",
  },
  {
    name: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/user/koppadidl392/",
    icon: <SiGeeksforgeeks className="profile-icon" />,
    className: "gfg",
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/divyasri93",
    icon: <SiCodechef className="profile-icon" />,
    className: "codechef",
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/23a95a0507",
    icon: <SiHackerrank className="profile-icon" />,
    className: "hackerrank",
  },
];

export default function Profile() {
  return (
    <div id="Profiles" className="certifications">
      <h1 className="ctitle">
        <FaCode className="code-icon" /> My <span className="highlight-text">Coding Profiles</span>
      </h1>

      <div className="profiles-container">
        {profiles.map((profile) => (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-card"
          >
            {profile.icon}
            <span className="profile-link">{profile.name}</span>
            <span className="tap-to-see">Tap to see</span>

          </a>
        ))}
      </div>
    </div>
  );
}






