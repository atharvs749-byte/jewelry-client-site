import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-700">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-lora text-textMain mb-6">Our Heritage</h1>
                <div className="w-12 h-px bg-accentGold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div>
                    <img
                        src="/images/heritage_story.webp"
                        alt="Heritage Workshop"
                        className="w-full rounded-lg shadow-sm object-cover aspect-square hover:shadow-md transition-shadow duration-500"
                    />
                </div>
                <div className="space-y-6 text-textMain/80 font-inter leading-relaxed font-light">
                    <p>
                        Established in 2026, AÉRE was born out of a simple desire: to create jewelry that speaks softly but resonates deeply.
                    </p>
                    <p>
                        We believe in 'Quiet Luxury'. It is an aesthetic where the true value lies not in overt branding, but in the perfection of the craft, the purity of the materials, and the timelessness of the design.
                    </p>
                    <p>
                        Each piece is thoughtfully conceptualized and meticulously crafted by master artisans who share our dedication to perfection. We source our materials ethically, ensuring that our creations are as kind to the earth as they are beautiful.
                    </p>
                </div>
            </div>

            <div className="text-center p-12 bg-white rounded-lg shadow-sm border border-textMain/5">
                <h2 className="text-2xl font-lora text-textMain mb-4">A Commitment to Excellence</h2>
                <p className="font-inter text-textMain/60 leading-relaxed font-light max-w-2xl mx-auto">
                    From the initial sketch to the final polish, every step of our process is guided by a commitment to excellence. We don't just make jewelry; we craft heirlooms meant to be cherished for generations.
                </p>
            </div>
        </div>
    );
};

export default About;
