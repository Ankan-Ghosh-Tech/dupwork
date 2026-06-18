import { useState } from "react";

export default function Skills_input({skills, setSkills}) {
    const [skill, setSkill] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();

            const value = skill.trim();

            if (!value) return;

            if (skills.includes(value)) return;

            setSkills([...skills, value]);
            setSkill("");
        }
    };

    const removeSkill = (index) => {
        setSkills(skills.filter((_, i) => i !== index));
    };
    
    
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills
            </label>

            <div className="w-full min-h-[56px] p-3 rounded-xl bg-gray-50 border border-gray-100 flex flex-wrap gap-2">

                {skills.map((item, index) => (
                    <div
                        key={index}
                        className="bg-black text-white px-4 py-2 rounded-full flex items-center gap-2"
                    >
                        <span>{item}</span>

                        <button
                            type="button"
                            onClick={() => removeSkill(index)}
                            className="text-white hover:text-gray-300"
                        >
                            ×
                        </button>
                    </div>
                ))}

                <input
                    type="text"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="React, Node.js, Python..."
                    className="flex-1 min-w-[150px] bg-transparent outline-none"
                />
            </div>
        </div>
    );
}