import React from 'react';
import './certifications.css';
import js from "../../assets/Certifications/js_hackerrank.pdf"
import cpp from "../../assets/Certifications/cisco_cpp.pdf"
import ccna from "../../assets/Certifications/23A95A0507_CCNA.pdf"
import sql from "../../assets/Certifications/sql_hackerRank.pdf"
import java from "../../assets/Certifications/java_hackerrank.pdf"
import fs from "../../assets/Certifications/gfgfullstack.pdf"
import od from "../../assets/Certifications/oracle_dbms.pdf"



function Certifications() {
    const certifications = [
        {
            id: 1,
            name: "JavaScript",
            company: "HackerRank",
            domain: "Web Development",
            file: js,
        },
        {
            id: 2,
            name: "CPP Programming Language",
            company: "Cisco",
            domain: "Programming",
            file: cpp,
        },
        {
            id: 3,
            name: "Introuction to Networks",
            company: "Cisco",
            domain: "Networking",
            file: ccna,
        },
        {
            id: 4,
            name: "JAVA Programming Language",
            company: "Hackerrank",
            domain: "Programming",
            file: java,
        },
        {
            id: 5,
            name: "Basics of SQL",
            company: "Hackerrank",
            domain: "Database Management",
            file: sql,
        },
        {
            id: 6,
            name: "Full Stack Bootcamp",
            company: "Geeks for Geeks",
            domain: "Full Stack Development",
            file: fs,
        },
        {
            id: 7,
            name: "Oracle Certified Foundations Associate",
            company: "Oracle",
            domain: "Database Management System",
            file: od,
        },
    ];
    

   const handleDownload = (file) => {
    const link = document.createElement('a');
    link.href = file;
    link.download = file.split('/').pop(); // Ensures correct filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};


    return (
        <div className="certifications" id="Certifications">
            <div className="ctitle"><span>Certifications</span></div>
            <div className="my-certifications">
                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Certification Name</th>
                                <th>Certified By</th>
                                <th>Domain</th>
                                <th>Download</th>
                            </tr>
                        </thead>
                        <tbody>
                            {certifications.map((cert, index) => (
                                <tr key={cert.id}>
                                    <td>{index + 1}</td>
                                    <td>{cert.name}</td>
                                    <td>{cert.company}</td>
                                    <td>{cert.domain}</td>
                                    <td>
                                        <button onClick={() => handleDownload(cert.file)}>
                                            Download
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Certifications;
