import { Play, Clock, MapPin, CheckCircle, Navigation, Video, Mic, Phone } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from 'recharts';
import mapImage from 'figma:asset/1cae525a34ed5e237b97dc63e37b6968508e095e.png';
import trackingMapImage from 'figma:asset/b1ac130f7e30e349f1c3473e6488153e374c276b.png';
import imgOmanMap from "figma:asset/f1dbe9ca9bff2d79ec035236d6c58806b65085de.png";
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { CountingNumber } from './components/CountingNumber';
import { useState, useEffect } from 'react';

export default function App() {
  // Active patient highlight state - rotates through active patients
  const [highlightedPatientId, setHighlightedPatientId] = useState<number | null>(null);
  
  // Incoming call state - tracks which doctor is receiving a call
  const [incomingCallDoctorId, setIncomingCallDoctorId] = useState<number | null>(null);
  
  // Ended call state - tracks which doctor just ended a call
  const [endedCallDoctorId, setEndedCallDoctorId] = useState<number | null>(null);

  // Doctor data - exactly 6 doctors
  const doctors = [
    {
      id: 1,
      name: 'Dr. James Wilson',
      code: 'C-201',
      specialty: 'Cardiologist',
      specialtyColor: '#00D9FF',
      status: 'In Consultation',
      patients: [
        { name: 'Sarah Mitchell', time: '2:30 PM', icon: 'clock' },
        { name: 'Video Call', location: 'Cardiac Wing', icon: 'location' }
      ],
      count: 12,
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQwNDI4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      name: 'Dr. Sarah Parker',
      code: 'C-305',
      specialty: 'Neurologist',
      specialtyColor: '#06FFA5',
      status: 'Available',
      patients: [],
      count: 8,
      image: 'https://images.unsplash.com/photo-1652549210870-bf3a6955f9d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjQwNDI4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      name: 'Dr. Michael Chen',
      code: 'C-108',
      specialty: 'Orthopedic Surgeon',
      specialtyColor: '#9D4EDD',
      status: 'Break',
      patients: [],
      count: 15,
      image: 'https://images.unsplash.com/photo-1751576027223-5880cadd5145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwc3VyZ2VvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzkyMjgyMHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 4,
      name: 'Dr. Emma Davis',
      code: 'C-412',
      specialty: 'Pediatrician',
      specialtyColor: '#FF006E',
      status: 'In Consultation',
      patients: [
        { name: 'Liam Johnson', time: '2:45 PM', icon: 'clock' },
        { name: 'Video Call', location: 'Pediatrics', icon: 'location' }
      ],
      count: 18,
      image: 'https://images.unsplash.com/photo-1632054226752-b1b40867f7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRvY3RvciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjM5OTg0ODB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 5,
      name: 'Dr. Ahmed Al-Rashid',
      code: 'C-512',
      specialty: 'Dermatologist',
      specialtyColor: '#FFB800',
      status: 'Available',
      patients: [],
      count: 10,
      image: 'https://images.unsplash.com/photo-1685218517968-e2c4eafdf648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDQ2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 6,
      name: 'Dr. Lisa Anderson',
      code: 'C-615',
      specialty: 'Oncologist',
      specialtyColor: '#FF006E',
      status: 'Break',
      patients: [],
      count: 14,
      image: 'https://images.unsplash.com/photo-1630962071084-315a960d1409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwd29tYW4lMjBoaWphYnxlbnwxfHx8fDE3NjQwNDYxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  // Nurse data - exactly 6 nurses
  const nurses = [
    { name: 'Sarah Johnson', id: 'N-1024', status: 'Available', patients: 8 },
    { name: 'Michael Chen', id: 'N-2048', status: 'Available', patients: 12 },
    { name: 'Emily Davis', id: 'N-3072', status: 'On Break', patients: 6 },
    { name: 'Ahmed Al-Rashid', id: 'N-4096', status: 'Available', patients: 10 },
    { name: 'Omar Hassan', id: 'N-6144', status: 'Available', patients: 9 },
    { name: 'David Kim', id: 'N-8192', status: 'On Break', patients: 5 }
  ];

  // Patient markers data
  const patientMarkers = [
    {
      id: 2,
      name: 'Fatima Al-Harthy',
      image: 'https://images.unsplash.com/photo-1630962071084-315a960d1409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwd29tYW4lMjBoaWphYnxlbnwxfHx8fDE3NjQwNDYxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'audio',
      position: { top: '32%', left: '65%' }
    },
    {
      id: 3,
      name: 'Youssef Al-Balushi',
      image: 'https://images.unsplash.com/photo-1615813967261-6cdcfc4c7edd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiJTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NDA0NjEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'video',
      position: { top: '38%', left: '72%' }
    },
    {
      id: 4,
      name: 'Khalid Al-Zadjali',
      image: 'https://images.unsplash.com/photo-1701958213864-2307a737e853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbWFuaSUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDA0NjEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'audio',
      position: { top: '52%', left: '68%' }
    },
    {
      id: 5,
      name: 'Hassan Al-Lawati',
      image: 'https://images.unsplash.com/photo-1758876203474-4425ac96181b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiJTIwYnVzaW5lc3NtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQwNDYxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'video',
      position: { top: '65%', left: '60%' }
    },
    {
      id: 6,
      name: 'Salem Al-Busaidi',
      image: 'https://images.unsplash.com/photo-1740153204804-200310378f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY0MDEzNzkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'video',
      position: { top: '28%', left: '52%' }
    },
    {
      id: 7,
      name: 'Mariam Al-Rashdi',
      image: 'https://images.unsplash.com/photo-1759334965532-da2aee7b129a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmFiJTIwd29tYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjQwNDYxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'audio',
      position: { top: '45%', left: '58%' }
    },
    {
      id: 8,
      name: 'Noor Al-Habsi',
      image: 'https://images.unsplash.com/photo-1620324037342-a5b1cc0265fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFyYWIlMjB3b21hbnxlbnwxfHx8fDE3NjQwNDYxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      callType: 'video',
      position: { top: '72%', left: '55%' }
    }
  ];

  // Hospital location (center of the map)
  const hospitalLocation = { top: '50%', left: '50%' };

  // Effect to rotate highlighted patient
  useEffect(() => {
    let currentId = 0;
    const interval = setInterval(() => {
      setHighlightedPatientId(patientMarkers[currentId].id);
      currentId = (currentId + 1) % patientMarkers.length;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Effect to simulate status-based call animations
  useEffect(() => {
    const availableDoctors = doctors.filter(d => d.status === 'Available');
    const consultingDoctors = doctors.filter(d => d.status === 'In Consultation');
    
    let availableIndex = 0;
    let consultingIndex = 0;

    const triggerCall = () => {
      if (availableDoctors.length > 0) {
        const doctorId = availableDoctors[availableIndex].id;
        setIncomingCallDoctorId(doctorId);
        
        setTimeout(() => {
          setIncomingCallDoctorId(null);
        }, 10000);
        
        availableIndex = (availableIndex + 1) % availableDoctors.length;
      }
      
      if (consultingDoctors.length > 0) {
        const doctorId = consultingDoctors[consultingIndex].id;
        setEndedCallDoctorId(doctorId);
        
        setTimeout(() => {
          setEndedCallDoctorId(null);
        }, 10000);
        
        consultingIndex = (consultingIndex + 1) % consultingDoctors.length;
      }
    };

    const initialTimeout = setTimeout(triggerCall, 3000);
    const interval = setInterval(triggerCall, 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#001a2e] p-3 relative">
      {/* Background grid effect */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      {/* Tech corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-cyan-400 opacity-50"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-cyan-400 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-cyan-400 opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-cyan-400 opacity-50"></div>

      <div className="relative max-w-[2000px] mx-auto h-screen flex flex-col">
        {/* Date/Time */}
        <div className="text-cyan-300/60 mb-2 text-sm">
          2025-09-01 09:21:08
        </div>

        {/* Top Chart Section - Full Width */}
        <div className="mb-3 card-3d">
          <div className="bg-[#0a2540] border border-cyan-500/30 rounded-lg backdrop-blur-sm shadow-glow p-5">
            <div className="grid grid-cols-2 gap-6">
              {/* Patient Overview Chart */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-cyan-300">Patient Overview</h3>
                  <div className="bg-cyan-400/20 px-3 py-1 rounded-full border border-cyan-400/50">
                    <span className="text-cyan-300 text-sm">Last 7 days</span>
                  </div>
                </div>
                
                {/* Legend */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#00D9FF]"></div>
                    <span className="text-cyan-300/80 text-sm">Child</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#06FFA5]"></div>
                    <span className="text-cyan-300/80 text-sm">Adult</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#9D4EDD]"></div>
                    <span className="text-cyan-300/80 text-sm">Elderly</span>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={[
                    { day: 'Mon', child: 85, adult: 45, elderly: 30 },
                    { day: 'Tue', child: 42, adult: 28, elderly: 15 },
                    { day: 'Wed', child: 90, adult: 38, elderly: 22 },
                    { day: 'Thu', child: 75, adult: 52, elderly: 35 },
                    { day: 'Fri', child: 65, adult: 48, elderly: 28 },
                    { day: 'Sat', child: 58, adult: 42, elderly: 25 },
                    { day: 'Sun', child: 72, adult: 50, elderly: 32 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#67e8f9" 
                      tick={{ fill: '#67e8f9', fontSize: 12 }}
                    />
                    <YAxis 
                      stroke="#67e8f9" 
                      tick={{ fill: '#67e8f9', fontSize: 12 }}
                    />
                    <Bar dataKey="child" fill="#00D9FF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="adult" fill="#06FFA5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="elderly" fill="#9D4EDD" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Consultation Activity Chart */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-cyan-300">Consultation Activity</h3>
                  <div className="flex gap-2">
                    <button className="bg-cyan-400/90 text-white px-3 py-1 rounded-md text-sm">Day</button>
                    <button className="bg-cyan-400/20 text-cyan-300 px-3 py-1 rounded-md text-sm border border-cyan-400/30">Week</button>
                    <button className="bg-cyan-400/20 text-cyan-300 px-3 py-1 rounded-md text-sm border border-cyan-400/30">Month</button>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
                    <span className="text-cyan-300/80 text-sm">Video Calls</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#3b82f6]"></div>
                    <span className="text-cyan-300/80 text-sm">Audio Calls</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
                    <span className="text-cyan-300/80 text-sm">In-Person</span>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={[
                    { time: '0', video: 420, audio: 380, inPerson: 310 },
                    { time: '4', video: 380, audio: 340, inPerson: 280 },
                    { time: '8', video: 950, audio: 820, inPerson: 720 },
                    { time: '12', video: 1050, audio: 920, inPerson: 840 },
                    { time: '16', video: 880, audio: 760, inPerson: 680 },
                    { time: '20', video: 620, audio: 540, inPerson: 480 },
                    { time: '24', video: 340, audio: 290, inPerson: 250 }
                  ]}>
                    <defs>
                      <linearGradient id="videoGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4}/>
                        <stop offset="100%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="audioGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="inPersonGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4}/>
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#67e8f9" 
                      tick={{ fill: '#67e8f9', fontSize: 12 }}
                      label={{ value: 'Hour', position: 'insideBottom', offset: -5, fill: '#67e8f9' }}
                    />
                    <YAxis 
                      stroke="#67e8f9" 
                      tick={{ fill: '#67e8f9', fontSize: 12 }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="video" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      fill="url(#videoGradient)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="audio" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      fill="url(#audioGradient)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="inPerson" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      fill="url(#inPersonGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid - 70/30 Split */}
        <div className="flex-1 grid gap-3" style={{ gridTemplateColumns: '7fr 3fr' }}>
          {/* Left Panel - Doctors & Nurses (50/50) */}
          <div className="flex flex-col gap-3">
            {/* Top Half - Doctors Section (50%) */}
            <div className="flex-1 card-3d">
              <div className="bg-[#0a2540] border border-cyan-500/30 rounded-lg backdrop-blur-sm shadow-glow h-full p-4 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl text-cyan-300">Doctor Details</h2>
                  <div className="bg-cyan-400/20 px-3 py-1 rounded-full border border-cyan-400/50">
                    <span className="text-cyan-300 text-sm">6 Doctors</span>
                  </div>
                </div>

                {/* Doctors Grid - 3x2 */}
                <div className="grid grid-cols-3 gap-3 flex-1">
                  {doctors.map((doctor) => {
                    const hasIncomingCall = incomingCallDoctorId === doctor.id && doctor.status === 'Available';
                    const hasEndedCall = endedCallDoctorId === doctor.id && doctor.status === 'In Consultation';
                    
                    // Determine specialty color based on status
                    const getSpecialtyColor = (status: string) => {
                      if (status === 'In Consultation') return '#ef4444'; // Red
                      if (status === 'Break') return '#eab308'; // Amber/Orange
                      if (status === 'Available') return '#10b981'; // Green
                      return '#10b981'; // Default to green
                    };
                    
                    return (
                      <div 
                        key={doctor.id} 
                        className={`bg-[#0a2540] rounded-lg p-3 border border-cyan-500/30 relative transition-all duration-300 ${
                          hasIncomingCall ? 'doctor-card-incoming-call' : hasEndedCall ? 'doctor-card-ended-call' : ''
                        }`}
                        style={{
                          animation: hasIncomingCall ? 'subtle3DCall 10s ease-in-out' : hasEndedCall ? 'subtle3DCallEnd 10s ease-in-out' : 'none'
                        }}
                      >
                        {hasIncomingCall && (
                          <div className="absolute -top-2 -right-2 z-10">
                            <div className="relative">
                              <div className="absolute inset-0 bg-green-500 rounded-full animate-ping"></div>
                              <div className="relative w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                                <Phone className="text-white" size={16} />
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {hasEndedCall && (
                          <div className="absolute -top-2 -right-2 z-10">
                            <div className="relative">
                              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping"></div>
                              <div className="relative w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                                <Phone className="text-white" size={16} />
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {doctor.status === 'Break' ? (
                          <div className="flex items-center gap-2">
                            <div className="relative flex-shrink-0">
                              <ImageWithFallback
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-10 h-10 rounded-full object-cover border-2 border-cyan-400/40"
                              />
                              <div className="absolute bottom-0 right-0 w-3 h-3 bg-yellow-500 rounded-full border-2 border-[#0a2540]"></div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="mb-0.5">
                                <span className="text-white text-xs">{doctor.name}</span>
                                <span className="text-cyan-400 text-xs ml-1">{doctor.code}</span>
                              </div>
                              <div className="text-xs" style={{ color: getSpecialtyColor(doctor.status), fontWeight: '600' }}>
                                {doctor.specialty}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <CheckCircle className="text-green-500" size={14} />
                              <span className="text-white text-xs">{doctor.count}</span>
                            </div>
                          </div>
                        ) : doctor.status === 'Available' ? (
                          <div className="flex items-center gap-2">
                            <div className="relative flex-shrink-0">
                              <ImageWithFallback
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a2540]"></div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-1 mb-0.5">
                                <span className="text-white text-xs">{doctor.name}</span>
                                <span className="text-cyan-400 text-xs">{doctor.code}</span>
                              </div>
                              <div className="text-xs" style={{ color: getSpecialtyColor(doctor.status), fontWeight: '600' }}>
                                {doctor.specialty}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <CheckCircle className="text-green-500" size={14} />
                              <span className="text-white text-xs">{doctor.count}</span>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="relative flex-shrink-0">
                                <ImageWithFallback
                                  src={doctor.image}
                                  alt={doctor.name}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0a2540]"></div>
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-baseline gap-1 mb-0.5">
                                  <span className="text-white text-xs">{doctor.name}</span>
                                  <span className="text-cyan-400 text-xs">{doctor.code}</span>
                                </div>
                                <div className="text-xs" style={{ color: getSpecialtyColor(doctor.status), fontWeight: '600' }}>
                                  {doctor.specialty}
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-1 flex-shrink-0">
                                <CheckCircle className="text-green-500" size={14} />
                                <span className="text-white text-xs">{doctor.count}</span>
                              </div>
                            </div>
                            
                            {doctor.patients.length > 0 && (
                              <div className="space-y-1 pl-1 text-xs">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <svg className="w-3 h-3 text-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                                    </svg>
                                    <span className="text-white">{doctor.patients[0].name}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock size={12} className="text-orange-400" />
                                    <span className="text-orange-400">{doctor.patients[0].time}</span>
                                  </div>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <Video size={12} className="text-green-400" />
                                    <span className="text-white">{doctor.patients[1].name}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <MapPin size={12} className="text-pink-400" />
                                    <span className="text-pink-400">{doctor.patients[1].location}</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Half - Nurses Section (50%) */}
            <div className="flex-1 card-3d">
              <div className="bg-[#0a2540] border border-cyan-500/30 rounded-lg backdrop-blur-sm shadow-glow h-full p-4 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl text-cyan-300">Nurse Details</h2>
                  <div className="bg-cyan-400/20 px-3 py-1 rounded-full border border-cyan-400/50">
                    <span className="text-cyan-300 text-sm">24 Active Nurses</span>
                  </div>
                </div>

                {/* Nurses Grid - 2 columns, 3 rows */}
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {nurses.map((nurse) => (
                    <div key={nurse.id} className="bg-[#0a2540]/80 rounded-lg border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-sm p-3 flex flex-col justify-between">
                      {/* Nurse Name */}
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-white truncate">{nurse.name}</h4>
                        {/* Status Badge */}
                        <div className={`px-2 py-0.5 rounded-md flex-shrink-0 text-xs ${
                          nurse.status === 'Available' ? 'bg-green-500/90' : 'bg-yellow-500/90'
                        } text-white`}>
                          {nurse.status}
                        </div>
                      </div>
                      
                      {/* Patient Count + Status */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-cyan-300">
                          <span className="text-cyan-400" style={{ fontWeight: '600' }}>{nurse.patients}</span>
                          <span className="text-cyan-300/80">Patients Consulted Today</span>
                        </div>
                        
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <div className={`w-2 h-2 rounded-full ${
                            nurse.status === 'Available' ? 'bg-green-500' : 'bg-yellow-500'
                          }`}></div>
                          <span className="text-xs" style={{ color: nurse.status === 'Available' ? '#10b981' : '#eab308' }}>
                            {nurse.status === 'Available' ? 'Available' : 'Not Available'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Tracking Appointments */}
          <div className="h-full">
            <div className="card-3d h-full">
              <div className="bg-[#0a2540] rounded-lg p-5 shadow-glow h-full flex flex-col border border-cyan-500/30">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-cyan-300">
                    Tracking Appointments
                  </h3>
                  <div className="bg-cyan-400/20 px-3 py-1 rounded-full border border-cyan-400/50">
                    <span className="text-cyan-300 text-sm">1056 appointments</span>
                  </div>
                </div>

                {/* Map Container */}
                <div className="flex-1 relative bg-[#001a2e] rounded-lg border-2 border-cyan-400/30 overflow-hidden">
                  {/* Oman Map Background */}
                  <img 
                    src={imgOmanMap} 
                    alt="Oman Map" 
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ zIndex: 1 }}
                  />
                  
                  {/* SVG Layer for Connection Arcs */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
                    <defs>
                      <filter id="arcGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                      
                      <linearGradient id="flowingGradientVideo" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(34, 197, 94, 0)" stopOpacity="0">
                          <animate attributeName="offset" values="-0.3;1" dur="2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="30%" stopColor="rgba(34, 197, 94, 1)" stopOpacity="1">
                          <animate attributeName="offset" values="0;1.3" dur="2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="60%" stopColor="rgba(34, 197, 94, 0.3)" stopOpacity="0.3">
                          <animate attributeName="offset" values="0.3;1.6" dur="2s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                      
                      <linearGradient id="flowingGradientAudio" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" stopOpacity="0">
                          <animate attributeName="offset" values="-0.3;1" dur="2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="30%" stopColor="rgba(59, 130, 246, 1)" stopOpacity="1">
                          <animate attributeName="offset" values="0;1.3" dur="2s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="60%" stopColor="rgba(59, 130, 246, 0.3)" stopOpacity="0.3">
                          <animate attributeName="offset" values="0.3;1.6" dur="2s" repeatCount="indefinite" />
                        </stop>
                      </linearGradient>
                    </defs>
                    
                    {patientMarkers.map((patient, index) => {
                      const patientX = parseFloat(patient.position.left);
                      const patientY = parseFloat(patient.position.top);
                      const hospitalX = parseFloat(hospitalLocation.left);
                      const hospitalY = parseFloat(hospitalLocation.top);
                      
                      const dx = patientX - hospitalX;
                      const dy = patientY - hospitalY;
                      
                      const curveFactor = 0.15;
                      const controlX = hospitalX + dx * 0.5 - dy * curveFactor;
                      const controlY = hospitalY + dy * 0.5 + dx * curveFactor;
                      
                      const pathData = `M ${hospitalX} ${hospitalY} Q ${controlX} ${controlY} ${patientX} ${patientY}`;
                      
                      let strokeColor = '#6b7280';
                      let gradientId = 'flowingGradientVideo';
                      
                      if (patient.callType === 'video') {
                        strokeColor = '#22c55e';
                        gradientId = 'flowingGradientVideo';
                      } else if (patient.callType === 'audio') {
                        strokeColor = '#3b82f6';
                        gradientId = 'flowingGradientAudio';
                      }
                      
                      return (
                        <g key={`arc-${patient.id}`}>
                          <path
                            d={pathData}
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth="1.5"
                            strokeOpacity={patient.callType ? "0.3" : "0.15"}
                            filter="url(#arcGlow)"
                            className="base-arc-glow"
                            style={{ animationDelay: `${index * 0.4}s` }}
                          />
                          
                          <path
                            d={pathData}
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth="1.5"
                            strokeOpacity={patient.callType ? "0.6" : "0.3"}
                            className="main-arc-line"
                            style={{ animationDelay: `${index * 0.4}s` }}
                          />
                          
                          {patient.callType && (
                            <path
                              d={pathData}
                              fill="none"
                              stroke={`url(#${gradientId})`}
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              filter="url(#arcGlow)"
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Hospital Location Marker */}
                  <div 
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ 
                      top: hospitalLocation.top, 
                      left: hospitalLocation.left,
                      zIndex: 15
                    }}
                  >
                    <div className="relative flex flex-col items-center hospital-marker">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-red-500/30 animate-ping"></div>
                        
                        <div className="relative w-14 h-14 bg-red-500 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                          <div className="relative">
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-2 bg-white"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-6 bg-white"></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-2 px-3 py-1 bg-red-500 text-white text-xs rounded-full shadow-md whitespace-nowrap">
                        Central Hospital
                      </div>
                    </div>
                  </div>
                  
                  {/* Patient Markers */}
                  {patientMarkers.map((patient, index) => {
                    const isHighlighted = highlightedPatientId === patient.id;
                    const isActive = patient.callType !== null;
                    
                    return (
                      <div 
                        key={patient.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 patient-circle-wrapper ${
                          isHighlighted && isActive ? 'patient-active-highlight' : ''
                        }`}
                        style={{ 
                          top: patient.position.top, 
                          left: patient.position.left,
                          animationDelay: `${index * 0.08}s`,
                          zIndex: isHighlighted ? 20 : 10
                        }}
                      >
                        <div className="relative flex flex-col items-center">
                          <div className={`relative patient-photo ${
                            patient.callType === 'video' ? 'video-call' : 
                            patient.callType === 'audio' ? 'audio-call' : 
                            'waiting'
                          } ${
                            isHighlighted && isActive ? 'highlight' : ''
                          }`}>
                            <ImageWithFallback
                              src={patient.image}
                              alt={patient.name}
                              className="rounded-full object-cover border-2 border-white w-10 h-10"
                            />
                            
                            {patient.callType && (
                              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center shadow-md ${
                                patient.callType === 'video' ? 'bg-green-500' : 'bg-blue-500'
                              }`}>
                                {patient.callType === 'video' ? (
                                  <Video size={12} className="text-white" />
                                ) : (
                                  <Mic size={12} className="text-white" />
                                )}
                              </div>
                            )}
                          </div>
                          
                          <div 
                            className="mt-1 text-xs text-gray-900 whitespace-nowrap bg-white/90 px-2 py-0.5 rounded shadow-sm patient-name-tag"
                            style={{ animationDelay: `${index * 0.08}s` }}
                          >
                            {patient.name}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  <button className="absolute bottom-4 right-4 w-10 h-10 bg-[#0a2540] rounded-full shadow-lg flex items-center justify-center border border-cyan-500/50 hover:border-cyan-400 transition-colors">
                    <Navigation size={20} className="text-cyan-400" />
                  </button>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-cyan-300 text-sm">Active Patient</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-cyan-300 text-sm">Video Call</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-cyan-300 text-sm">Audio Call</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}