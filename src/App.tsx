import React, { useState, useMemo } from 'react';
import { BackgroundGrid } from './components/layout/BackgroundGrid';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { TimelineContainer } from './components/timeline/TimelineContainer';
import { TimelineFilter } from './components/timeline/TimelineFilter';
import { SlideViewer } from './components/presentation/SlideViewer';
import { TeamSection } from './components/presentation/TeamSection';
import { MilestoneDetailModal } from './components/milestone/MilestoneDetailModal';
import { MILESTONES } from './data/milestones';
import { CategoryGroup, Milestone, ViewMode } from './types/timeline';

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const [selectedGroup, setSelectedGroup] = useState<CategoryGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalMilestone, setActiveModalMilestone] = useState<Milestone | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const filteredMilestones = useMemo(() => {
    return MILESTONES.filter((m) => {
      const matchesGroup = selectedGroup === 'all' || m.categoryGroup === selectedGroup;
      const matchesSearch =
        searchQuery === '' ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.year.toString().includes(searchQuery) ||
        m.categoryTag.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGroup && matchesSearch;
    });
  }, [selectedGroup, searchQuery]);

  const currentSlideMilestone = useMemo(() => {
    return filteredMilestones[slideIndex] || filteredMilestones[0] || MILESTONES[0];
  }, [filteredMilestones, slideIndex]);

  const handleStartExploring = () => {
    const timelineElement = document.getElementById('timeline-content');
    if (timelineElement) {
      timelineElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTeam = () => {
    const teamElement = document.getElementById('team-section');
    if (teamElement) {
      teamElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNextSlide = () => {
    if (slideIndex < filteredMilestones.length - 1) {
      setSlideIndex((prev) => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
    }
  };

  const handleOpenDetailModal = (milestone: Milestone) => {
    setActiveModalMilestone(milestone);
  };

  const handleCloseModal = () => {
    setActiveModalMilestone(null);
  };

  return (
    <div className="relative min-h-screen bg-[#0B0F19] text-[#B6BDC7] flex flex-col font-body selection:bg-[#3DA9FC] selection:text-white">
      <BackgroundGrid />

      <Header onOpenTeamModal={handleScrollToTeam} />

      <main className="flex-1 z-10">
        <HeroSection
          onStartExploring={handleStartExploring}
          onOpenTeam={handleScrollToTeam}
        />

        <div id="timeline-content" className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          {viewMode === 'timeline' ? (
            <>
              <TimelineFilter
                selectedGroup={selectedGroup}
                onSelectGroup={setSelectedGroup}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                activeCount={filteredMilestones.length}
                totalCount={MILESTONES.length}
              />
              <TimelineContainer
                milestones={filteredMilestones}
                onOpenDetail={handleOpenDetailModal}
              />
            </>
          ) : (
            <SlideViewer
              milestone={currentSlideMilestone}
              currentIndex={slideIndex}
              totalSlides={filteredMilestones.length}
              onNext={handleNextSlide}
              onPrev={handlePrevSlide}
              onOpenDetail={handleOpenDetailModal}
            />
          )}
        </div>

        <div id="team-section">
          <TeamSection />
        </div>
      </main>

      <Footer />

      <MilestoneDetailModal
        milestone={activeModalMilestone}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;
