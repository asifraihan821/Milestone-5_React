import { useState } from 'react';

const Skills = () => {
    const [skills, setSkills] = useState(['Python','Javascript']);

    const handleSkills = () => {
        //setSkills([...skills, 'react','Django']);

        // setSkills(skills.filter((item) => item != 'React'));

        setSkills(skills.map(item => item == 'Javascript'? item = 'react': item))

        // for removing item
        // setSkills(skills.filter((item) => item != 'Python'));

        //for updating item
        // setSkills(skills.map(item => item == 'Javascript'? item = 'React': item));

    }
    return (
        <div>
            <ul className='m-5 list-disc'>
                {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
            <button onClick={handleSkills}>update Skills</button>
        </div>
    );
};

export default Skills;