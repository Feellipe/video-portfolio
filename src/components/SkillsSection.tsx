'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ChevronDown, ChevronUp, Play } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { skills, type Skill } from '@/lib/skills-data';

// Custom dot component with hover effect
interface CustomDotProps {
  cx?: number;
  cy?: number;
  payload?: { id: string; skill: string; level: number };
  onClick?: (id: string) => void;
}

const CustomDot = ({ cx, cy, payload, onClick }: CustomDotProps) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!cx || !cy || !payload) return null;

  return (
    <circle
      cx={cx}
      cy={cy}
      r={isHovered ? 12 : 8}
      fill={isHovered ? '#ffffff' : '#E91E8C'}
      stroke={isHovered ? '#E91E8C' : '#00D4FF'}
      strokeWidth={isHovered ? 3 : 2}
      style={{ 
        filter: isHovered ? 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))' : 'none',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(payload.id)}
    />
  );
};

// Custom tick component with proper positioning and hover effect
interface CustomTickProps {
  x?: number;
  y?: number;
  payload?: { value: string; index: number; coordinate: number };
  skillData: { id: string; skill: string; level: number }[];
  onLabelClick: (id: string) => void;
  cx?: number;
  cy?: number;
  outerRadius?: number;
}

const CustomTick = ({ x, y, payload, skillData, onLabelClick, cx = 0, cy = 0 }: CustomTickProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  if (!x || !y || !payload) return null;
  
  const skillId = skillData[payload.index]?.id;
  
  // Calculate angle to determine text anchor
  const angle = payload.coordinate || 0;
  const isLeft = angle > 90 && angle < 270;
  
  // Offset labels outward from the chart edge
  const labelOffset = 20;
  let offsetX = x;
  let offsetY = y;
  
  // Push labels outward based on their position
  const radians = (angle - 90) * (Math.PI / 180);
  offsetX = x + Math.cos(radians) * labelOffset;
  offsetY = y + Math.sin(radians) * labelOffset;
  
  return (
    <g 
      style={{ cursor: 'pointer' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => skillId && onLabelClick(skillId)}
    >
      <text
        x={offsetX}
        y={offsetY}
        textAnchor={isLeft ? 'end' : 'start'}
        dominantBaseline="middle"
        fill={isHovered ? '#ffffff' : '#9ca3af'}
        fontSize={isHovered ? 13 : 11}
        fontWeight={isHovered ? 600 : 500}
        style={{ 
          transition: 'all 0.2s ease',
          filter: isHovered ? 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.5))' : 'none'
        }}
      >
        {payload.value}
      </text>
    </g>
  );
};

export function SkillsSection() {
  const [openSkills, setOpenSkills] = useState<string[]>([]);
  const skillRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const radarData = skills.map((skill) => ({
    skill: skill.name,
    level: skill.level,
    fullMark: 100,
    id: skill.id,
  }));

  const toggleSkill = (skillId: string) => {
    setOpenSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId]
    );
  };

  const scrollToSkill = useCallback((skillId: string) => {
    // Open the skill if closed
    setOpenSkills((prev) => {
      if (!prev.includes(skillId)) {
        return [...prev, skillId];
      }
      return prev;
    });
    
    // Scroll to the skill section
    setTimeout(() => {
      const element = skillRefs.current[skillId];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }, []);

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
            Click on the chart points or labels to learn more about each skill.
          </motion.p>
        </div>

        {/* Radar Chart */}
        <motion.div
          className="relative mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="w-full max-w-lg mx-auto h-[420px] sm:h-[480px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="55%" data={radarData}>
                <PolarGrid 
                  stroke="rgba(255,255,255,0.1)" 
                />
                <PolarAngleAxis 
                  dataKey="skill"
                  tick={({ x, y, payload }) => (
                    <CustomTick 
                      x={x} 
                      y={y} 
                      payload={payload}
                      skillData={radarData}
                      onLabelClick={scrollToSkill}
                    />
                  )}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={{ fill: '#6b7280', fontSize: 10 }}
                  tickCount={5}
                />
                <Radar
                  name="Skill Level"
                  dataKey="level"
                  stroke="#E91E8C"
                  fill="url(#radarGradient)"
                  fillOpacity={0.6}
                  strokeWidth={2}
                  dot={<CustomDot onClick={scrollToSkill} />}
                />
                <defs>
                  <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E91E8C" />
                    <stop offset="100%" stopColor="#00D4FF" />
                  </linearGradient>
                </defs>
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Click hint */}
          <p className="text-center text-gray-500 text-sm mt-4">
            💡 Click on labels or chart points to jump to skill details
          </p>
        </motion.div>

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
