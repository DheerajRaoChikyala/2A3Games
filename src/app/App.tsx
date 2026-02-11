import React, { useState, useEffect } from 'react';
import { DiscoverView } from './components/DiscoverView';
import { MyTournamentsView } from './components/MyTournamentsView';
import { ProfileView } from './components/ProfileView';
import { OrganizerDashboard } from './components/OrganizerDashboard';
import { BottomNav } from './components/BottomNav';
import { TournamentDetailsView } from './components/TournamentDetailsView';
import { RegistrationFlow } from './components/RegistrationFlow';
import { QRScanner } from './components/QRScanner';
import { TournamentHomeView } from './components/TournamentHomeView';
import { CreateTournamentWizard } from './components/CreateTournamentWizard';
import { RegistrationManagementView } from './components/RegistrationManagementView';
import { ScoringView } from './components/ScoringView';
import { MiscOverlays } from './components/MiscOverlays';
import { PlayerWinningsView } from './components/PlayerWinningsView';
import { OrganizerEarningsView } from './components/OrganizerEarningsView';
import { TournamentFinanceView } from './components/TournamentFinanceView';
import { MatesView } from './components/MatesView';
import { AuthView } from './components/AuthView';
import { Tournament } from './components/TournamentCard';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

// Types for deep navigation
export type PlayerTab = 'discover' | 'my-tournaments' | 'profile';
export type OrganizerTab = 'dashboard' | 'create' | 'org-profile';
export type Role = 'player' | 'organizer';

export type OverlayState = 
  | { type: 'none' }
  | { type: 'details'; tournamentId: string; tournament: Tournament }
  | { type: 'register'; tournamentId: string; tournament: Tournament }
  | { type: 'scan'; mode: 'check-in' | 'search'; tournamentId?: string }
  | { type: 'tournament-home'; tournamentId: string; tournament: Tournament }
  | { type: 'create-tournament' }
  | { type: 'manage-registrations' }
  | { type: 'score-match'; matchId?: string; tournamentId?: string }
  | { type: 'payout-settings' }
  | { type: 'notifications' }
  | { type: 'support' }
  | { type: 'player-winnings' }
  | { type: 'organizer-earnings' }
  | { type: 'mates' }
  | { type: 'tournament-finance'; tournamentId: string; tournament: Tournament };

const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: "2",
    name: "Premier League T10",
    sport: "Cricket",
    date: "Feb 20-22, 2026",
    venue: "Green Valley Stadium",
    fee: "₹1,200",
    image: "https://images.unsplash.com/photo-1698844013403-b7c4cf0d3b2f",
    spotsLeft: 4,
    totalSpots: 16,
    category: ["Teams", "Open"],
    status: "upcoming",
    organizer: "Sports Pro Events",
    distance: "5.1 km",
    mode: "offline",
    format: "League + Knockout",
    startTime: "07:00 AM",
    registrationCloseAt: "2026-02-18T18:00:00Z",
    checkInWindow: { open: "06:30 AM", close: "07:30 AM" },
    rules: {
      critical: [
        "Standard T10 rules apply",
        "White balls will be used",
        "11 players + 2 subs allowed",
      ],
      additional: ["Umpire's decision is final"],
    },
    refundPolicy: "No refunds after Feb 18th",
    payoutMethod: "Platform Secure Payout",
    payoutTimeline: "Instantly after results",
    supportLinks: { phone: "+919888776655" },
    schedule: [
      { time: "07:00 AM", activity: "Match 1: Group A" },
      { time: "10:00 AM", activity: "Match 2: Group B" },
    ],
    prizes: {
      pool: "₹1,00,000",
      breakdown: [
        { label: "Champions", amount: "₹60,000" },
        { label: "Runners", amount: "₹30,000" },
      ],
    },
  },
  {
    id: "1",
    name: "Summer Badminton Open 2026",
    sport: "Badminton",
    date: "Feb 15, 2026",
    venue: "City Sports Arena, Sector 44",
    fee: "₹499",
    image: "https://images.unsplash.com/photo-1613918431551-b2ef2720387c",
    spotsLeft: 8,
    totalSpots: 32,
    category: ["Singles", "Intermediate"],
    status: "upcoming",
    organizer: "Elite Smashers Club",
    distance: "2.5 km",
    mode: "offline",
    format: "Single Knockout",
    startTime: "09:00 AM",
    registrationCloseAt: "2026-02-13T23:59:59Z",
    checkInWindow: { open: "08:00 AM", close: "08:45 AM" },
    rules: {
      critical: [
        "Non-marking shoes mandatory",
        "Report 30 mins before match",
        "Valid ID proof required",
      ],
      additional: [
        "Mavis 350 shuttles will be used",
        "Standard BWF rules apply",
      ],
    },
    refundPolicy: "Full refund if cancelled 48h before event",
    payoutMethod: "Paid by organizer",
    payoutTimeline: "Within 24 hours of finals",
    supportLinks: { whatsapp: "+919876543210", phone: "+919876543210" },
    schedule: [
      { time: "08:00 AM", activity: "Check-in & Kit Collection" },
      { time: "09:00 AM", activity: "Inauguration & Round 1" },
      { time: "02:00 PM", activity: "Quarter Finals" },
      { time: "05:00 PM", activity: "Finals & Presentation" },
    ],
    prizes: {
      pool: "₹25,000",
      breakdown: [
        { label: "Winner", amount: "₹15,000" },
        { label: "Runner Up", amount: "₹7,000" },
        { label: "Semi-Finalists", amount: "₹1,500" },
      ],
    },
    updates: [
      {
        type: "Announcement",
        time: "2h ago",
        content: "New refreshments partner onboarded!",
        isPinned: true,
      },
    ],
  },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<Role>('player');
  const [playerTab, setPlayerTab] = useState<PlayerTab>('discover');
  const [organizerTab, setOrganizerTab] = useState<OrganizerTab>('dashboard');
  const [overlay, setOverlay] = useState<OverlayState>({ type: 'none' });
  const [tournaments, setTournaments] = useState<Tournament[]>(INITIAL_TOURNAMENTS);

  const handlePublishTournament = (newTournament: Tournament) => {
    setTournaments([newTournament, ...tournaments]);
    setOverlay({ type: 'none' });
    setOrganizerTab('dashboard');
    toast.success('Tournament Published Successfully!', {
      description: `Entry fee calculated: ${newTournament.fee}`
    });
  };

  // Persistence Mock
  useEffect(() => {
    const savedAuth = localStorage.getItem('tournament_auth');
    if (savedAuth) {
      const { auth, savedRole } = JSON.parse(savedAuth);
      setIsAuthenticated(auth);
      setRole(savedRole);
    }
  }, []);

  const handleLogin = (selectedRole: Role) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
    localStorage.setItem('tournament_auth', JSON.stringify({ auth: true, savedRole: selectedRole }));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setOverlay({ type: 'none' });
    setPlayerTab('discover');
    setOrganizerTab('dashboard');
    localStorage.removeItem('tournament_auth');
    toast.info('Logged out successfully');
  };

  const handleSwitchRole = () => {
    const newRole = role === 'player' ? 'organizer' : 'player';
    setRole(newRole);
    setOverlay({ type: 'none' });
    toast.success(`Switched to ${newRole.charAt(0).toUpperCase() + newRole.slice(1)} Mode`);
  };

  const activeTab = role === 'player' ? playerTab : organizerTab;
  const setActiveTab = (tab: string) => {
    if (role === 'player') setPlayerTab(tab as PlayerTab);
    else setOrganizerTab(tab as OrganizerTab);
  };

  const handleBack = () => {
    if (overlay.type === 'register') {
      setOverlay({ type: 'details', tournamentId: overlay.tournamentId, tournament: overlay.tournament });
    } else {
      setOverlay({ type: 'none' });
    }
  };

  // Content Rendering
  const renderPlayerContent = () => {
    switch (playerTab) {
      case 'discover':
        return (
          <DiscoverView 
            tournaments={tournaments}
            onSelectTournament={(t) => setOverlay({ type: 'details', tournamentId: t.id, tournament: t })} 
            onNotificationsClick={() => setOverlay({ type: 'notifications' })}
          />
        );
      case 'my-tournaments':
        return (
          <MyTournamentsView 
            onSelectTournament={(t) => setOverlay({ type: 'tournament-home', tournamentId: t.id, tournament: t })} 
          />
        );
      case 'profile':
        return (
          <ProfileView 
            role={role} 
            onSwitchRole={handleSwitchRole} 
            onOverlayClick={(type) => {
              if (type === 'logout') handleLogout();
              else setOverlay({ type } as any);
            }}
          />
        );
      default:
        return null;
    }
  };

  const renderOrganizerContent = () => {
    switch (organizerTab) {
      case 'dashboard':
        return (
          <OrganizerDashboard 
            tournaments={tournaments}
            onScanClick={() => setOverlay({ type: 'scan', mode: 'check-in' })} 
            onActionClick={(action, data) => {
              if (action === 'registrations') setOverlay({ type: 'manage-registrations' });
              if (action === 'scoring') setOverlay({ type: 'score-match' });
              if (action === 'earnings') setOverlay({ type: 'organizer-earnings' });
              if (action === 'finance' && data) setOverlay({ type: 'tournament-finance', tournamentId: data.id, tournament: data });
              if (action === 'create') setOverlay({ type: 'create-tournament' });
              if (action === 'notifications') setOverlay({ type: 'notifications' });
            }}
          />
        );
      case 'create':
        return <CreateTournamentWizard onClose={() => setOrganizerTab('dashboard')} onComplete={() => setOrganizerTab('dashboard')} />;
      case 'org-profile':
        return (
          <ProfileView 
            role={role} 
            onSwitchRole={handleSwitchRole} 
            onOverlayClick={(type) => {
              if (type === 'logout') handleLogout();
              else setOverlay({ type } as any);
            }}
          />
        );
      default:
        return null;
    }
  };

  const isOverlayOpen = overlay.type !== 'none';

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#F8F9FB] shadow-2xl relative overflow-hidden flex flex-col font-sans selection:bg-blue-100">
      <Toaster position="top-center" richColors closeButton />
      
      {!isAuthenticated ? (
        <AuthView onLogin={handleLogin} />
      ) : (
        <>
          <div className={`flex-1 overflow-y-auto no-scrollbar transition-all duration-500 ${isOverlayOpen ? 'blur-sm scale-[0.98] pointer-events-none' : ''}`}>
            {role === 'player' ? renderPlayerContent() : renderOrganizerContent()}
          </div>

          <BottomNav 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            role={role} 
            disabled={isOverlayOpen}
          />
        </>
      )}

      {/* Deep Navigation Overlay Stack */}
      <AnimatePresence mode="wait">
        {overlay.type === 'details' && (
          <TournamentDetailsView 
            key="details"
            tournament={overlay.tournament}
            onBack={handleBack}
            onRegister={(t) => setOverlay({ type: 'register', tournamentId: t.id, tournament: t })}
            onViewMyTournament={(t) => setOverlay({ type: 'tournament-home', tournamentId: t.id, tournament: t })}
          />
        )}

        {overlay.type === 'register' && (
          <RegistrationFlow 
            key="register"
            tournament={overlay.tournament}
            onClose={handleBack}
            onComplete={() => {
              setOverlay({ type: 'none' });
              setPlayerTab('my-tournaments');
            }}
          />
        )}

        {overlay.type === 'scan' && (
          <QRScanner 
            key="scan"
            onClose={handleBack}
            onScan={(id) => {
              toast.success(`Check-in Successful: ${id}`);
              setOverlay({ type: 'none' });
            }}
          />
        )}

        {overlay.type === 'tournament-home' && (
          <TournamentHomeView 
            key="home"
            tournament={overlay.tournament}
            role={role}
            onBack={handleBack}
            onSupportClick={() => setOverlay({ type: 'support' })}
            onFinanceClick={() => setOverlay({ type: 'tournament-finance', tournamentId: overlay.tournamentId, tournament: overlay.tournament })}
            onScoreMatch={() => setOverlay({ type: 'score-match', tournamentId: overlay.tournamentId })}
            onScanClick={() => setOverlay({ type: 'scan', mode: 'check-in' })}
          />
        )}

        {overlay.type === 'create-tournament' && (
          <CreateTournamentWizard 
            key="create-wiz" 
            onClose={handleBack} 
            onComplete={handlePublishTournament} 
          />
        )}

        {overlay.type === 'manage-registrations' && (
          <RegistrationManagementView key="mgmt" onClose={handleBack} />
        )}

        {overlay.type === 'score-match' && (
          <ScoringView key="scoring" onClose={handleBack} />
        )}

        {overlay.type === 'player-winnings' && (
          <PlayerWinningsView key="winnings" onClose={handleBack} />
        )}

        {overlay.type === 'organizer-earnings' && (
          <OrganizerEarningsView key="earnings" onClose={handleBack} />
        )}

        {overlay.type === 'mates' && (
          <MatesView key="mates" onBack={handleBack} />
        )}

        {overlay.type === 'tournament-finance' && (
          <TournamentFinanceView 
            key="finance" 
            tournament={overlay.tournament} 
            onClose={handleBack} 
          />
        )}

        {(overlay.type === 'notifications' || overlay.type === 'support' || overlay.type === 'payout-settings') && (
          <MiscOverlays key="misc" type={overlay.type} onClose={handleBack} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
