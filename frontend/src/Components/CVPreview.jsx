import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export default function CVPreview({ cvData, setShowPreview }) {

    const cvRef = useRef();

    const normalizeColor = (value, fallback) => {
        if (!value) return fallback;
        if (!value.includes("oklch")) return value;

        const probe = document.createElement("span");
        probe.style.color = value;
        document.body.appendChild(probe);
        const parsed = window.getComputedStyle(probe).color;
        document.body.removeChild(probe);

        return parsed && !parsed.includes("oklch") ? parsed : fallback;
    };

    const downloadPDF = async () => {
        const element = cvRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff",
                windowWidth: document.documentElement.offsetWidth,
                windowHeight: document.documentElement.offsetHeight,
                onclone: (clonedDoc) => {
                    const clonedRoot = clonedDoc.querySelector("[data-pdf-root='true']");
                    if (!clonedRoot) return;

                    clonedRoot.querySelectorAll("*").forEach((node) => {
                        const computed = clonedDoc.defaultView.getComputedStyle(node);

                        node.style.backdropFilter = "none";
                        node.style.color = normalizeColor(computed.color, "#000000");
                        node.style.backgroundColor = normalizeColor(computed.backgroundColor, "transparent");
                        node.style.borderTopColor = normalizeColor(computed.borderTopColor, "#d1d5db");
                        node.style.borderRightColor = normalizeColor(computed.borderRightColor, "#d1d5db");
                        node.style.borderBottomColor = normalizeColor(computed.borderBottomColor, "#d1d5db");
                        node.style.borderLeftColor = normalizeColor(computed.borderLeftColor, "#d1d5db");
                        node.style.textDecorationColor = normalizeColor(computed.textDecorationColor, node.style.color || "#000000");
                    });
                }
            });

            const imgData = canvas.toDataURL("image/png");
            
            const pdfWidth = 210;
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            const pdfDoc = new jsPDF("p", "mm", [pdfWidth, pdfHeight]);
            pdfDoc.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
            
            const sanitizedName = (cvData.personalInfo.fullName || "My_CV").replace(/[^a-z0-9]/gi, '_');
            pdfDoc.save(`${sanitizedName}.pdf`);

        } catch (err) {
            console.error("PDF generation error:", err);
            alert("PDF failed unexpectedly. Please try again.");
        }
    };

    const [themeColor, setThemeColor] = useState("#2563eb");

    return (
        <div className="w-full min-h-screen flex flex-col items-center p-6 print:bg-white">
        
            {/* TOP ACTION BAR */}
            <div className="w-full max-w-[210mm] flex justify-between items-center mb-4 print:hidden">
                <button onClick={() => setShowPreview(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded shadow">← Back</button>
                <div className="flex items-center gap-2 mb-4 print:hidden">
                    <label htmlFor="themeColor" className="font-semibold text-gray-700">Choose Theme Color:</label>
                    <input type="color" id="themeColor"value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-10 h-10 p-1 rounded cursor-pointer border border-gray-300"/>
                </div>
                <button onClick={downloadPDF} className="bg-blue-600 text-white px-4 py-2 rounded shadow">Download</button>            
            </div>

            {/* CV BODY */}
            <div ref={cvRef} data-pdf-root="true" style={{ backgroundColor: "#ffffff", color: "#000000", border: "1px solid #d1d5db" }} className="w-full max-w-[210mm] min-h-[297mm]">
                
                {/* HEADER */}
                <div className="text-white p-6 text-center items-center gap-6" style={{ backgroundColor: themeColor }}>
                    <h1 style={{ fontSize: "35px", fontFamily: "serif", fontWeight: "bold", letterSpacing: "0.5px", wordBreak: "break-word", lineHeight: "1.2", textTransform: "uppercase" }}>{cvData.personalInfo.fullName || "Your Name"}</h1>
                    <p className="text-sm">{cvData.personalInfo.address} | {cvData.personalInfo.phone} | {cvData.personalInfo.email}</p>
                </div>

                {/* CONTENT */}
                <div className="grid grid-cols-4 gap-6 p-6">

                    {/* LEFT SIDEBAR */}
                    <div className="col-span-1 border-r pr-4">

                        <div className="text-white flex items-center gap-6">
                            {cvData.personalInfo.photo && (
                                <img src={cvData.personalInfo.photo} alt="profile" className="rounded-full border-4"/>
                            )}
                        </div>

                        {/* SKILLS */}
                        {cvData.skills?.length > 0 && (
                            <section className="mb-5 mt-4">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Skills</h2>
                                <ul className="text-sm ml-3 space-y-0.5">
                                    {cvData.skills.map((s, i) => (
                                        <li key={i}>• {s}</li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* STRENGTHS */}
                        {cvData.strengths?.length > 0 && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Strengths</h2>
                                <ul className="text-sm ml-3">
                                    {cvData.strengths.map((s, i) => (
                                        <li key={i}>• {s}</li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* LANGUAGES */}
                        {cvData.languages?.length > 0 && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Languages</h2>
                                <p className="text-sm ml-2">{cvData.languages.join(", ")}</p>
                            </section>
                        )}

                        {/* HOBBIES */}
                        {cvData.hobbies?.length > 0 && (
                            <section>
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Interests</h2>
                                <ul className="text-sm ml-3">
                                    {cvData.hobbies.map((h, i) => (
                                        <li key={i}>• {h}</li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="col-span-3">

                        {/* SUMMARY */}
                        {cvData.personalInfo.summary && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Profile</h2>
                                <p className="text-sm leading-relaxed">{cvData.personalInfo.summary}</p>
                            </section>
                        )}

                        {/* EDUCATION */}
                        {cvData.education?.length > 0 && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Education</h2>

                                <table className="w-full text-sm border border-gray-300">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="p-2 text-center">Institution</th>
                                            <th className="p-2 text-center">Degree</th>
                                            <th className="p-2 text-center">Board</th>
                                            <th className="p-2 text-center">Percentage (%)</th>
                                            <th className="p-2 text-center">Passing Year</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {cvData.education.map((edu) => (
                                        <tr key={edu.id} className="border-t">
                                            <td className="p-2">{edu.school}</td>
                                            <td className="p-2 text-center">{edu.degree}</td>
                                            <td className="p-2 text-center">{edu.board}</td>
                                            <td className="p-2 text-center">{edu.marks}</td>
                                            <td className="p-2 text-center">{edu.passingyear}</td>
                                        </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </section>
                        )}

                        {/* EXPERIENCE */}
                        {cvData.experience?.length > 0 && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Experience</h2>
                                <ul className="text-sm space-y-2 ml-3">
                                    {cvData.experience.map((exp) => (
                                        <li key={exp.id}>
                                            <span className="font-semibold">{exp.position}</span> at <span className="font-medium">{exp.company}</span>
                                            <p className="text-gray-600 text-xs mt-1">{exp.description}</p>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* PROJECTS */}
                        {cvData.projects?.length > 0 && (
                            <section className="mb-5">
                                <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>Projects</h2>
                                <ul className="text-sm space-y-2 ml-3">
                                    {cvData.projects.map((p, i) => (
                                        <li key={i}>
                                            <span className="font-semibold">{p.name}</span>{" "}
                                            {p.tech && (
                                                <span className="text-gray-600">({p.tech})</span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* ACHIEVEMENTS */}
                        {cvData.achievements?.length > 0 && (
  <section>
    <h2 className="font-bold border-b pb-1 mb-2" style={{ color: themeColor }}>
      Achievements
    </h2>

    <ul className="text-sm space-y-2 ml-3">
      {cvData.achievements.map((a, i) => (
        <li key={i}>
          <span className="font-semibold">{a.title}</span>

          {(a.project || a.issuer || a.year) && (
            <p className="text-gray-600 text-xs mt-1">
              {a.project && `${a.project} `}
              {a.issuer && `• ${a.issuer} `}
              {a.year && `• ${a.year}`}
            </p>
          )}
        </li>
      ))}
    </ul>
  </section>
)}
                    </div>
                </div>
            </div>
        </div>
    );
}