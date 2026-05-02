'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Play } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { skills, type Skill } from '@/lib/skills-data';

export function SkillsSection() {
  const [openSkills, setOpenSkills] = useState<string[]>([]);
  const skillRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleSkill = (skillId: string) => {
    setOpenSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId]
    );
  };

  return (
    <section id="skills" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* Gradient Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#E91E8C] to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-white">My </span>
            <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Expand each skill to learn more about my experience and proficiency.
          </motion.p>
        </div>

        {/* Collapsible Skills List */}
        <div className="space-y-3 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              isOpen={openSkills.includes(skill.id)}
              onToggle={() => toggleSkill(skill.id)}
              skillRef={(el: HTMLDivElement | null) => { skillRefs.current[skill.id] = el; }}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Skill Card Component
interface SkillCardProps {
  skill: Skill;
  isOpen: boolean;
  onToggle: () => void;
  skillRef: (el: HTMLDivElement | null) => void;
  delay: number;
}

const SkillCard = ({ skill, isOpen, onToggle, skillRef, delay }: SkillCardProps) => {
  return (
    <motion.div
      ref={skillRef}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <Collapsible open={isOpen} onOpenChange={onToggle}>
        <div className="rounded-lg border border-white/10 bg-card/50 backdrop-blur-sm overflow-hidden">
          {/* Trigger Header */}
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between p-4 sm:p-5 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                {/* Skill Level Indicator */}
                <div className="relative w-12 h-12 flex-shrink-0">
                  <svg className="w-12 h-12 -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke={skill.level >= 90 ? '#E91E8C' : skill.level >= 80 ? '#00D4FF' : '#8B5CF6'}
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray={`${skill.level * 1.256} 125.6`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                    {skill.level}
                  </span>
                </div>

                {/* Skill Name */}
                <div className="text-left">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-1.5 w-24 sm:w-32 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#E91E8C] to-[#00D4FF] rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Expand/Collapse Icon */}
              <div className="text-gray-400">
                {isOpen ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </div>
            </div>
          </CollapsibleTrigger>

          {/* Expandable Content */}
          <CollapsibleContent>
            <div className="px-4 sm:px-5 pb-5 pt-0">
              <div className="border-t border-white/10 pt-4 mt-1">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* GIF Placeholder */}
                  <div className="flex-shrink-0 w-full md:w-64 aspect-video rounded-lg bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
                    {skill.gifUrl ? (
                      <img
                        src={skill.gifUrl}
                        alt={skill.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="text-center p-4">
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2">
                          <Play className="w-5 h-5 text-gray-400" />
                        </div>
                        <p className="text-gray-500 text-xs">GIF placeholder</p>
                        <p className="text-gray-600 text-xs mt-1">Add your demo GIF here</p>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="flex-1">
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </motion.div>
  );
};
