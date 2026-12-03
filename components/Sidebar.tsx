/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Bird, ThermometerSun, Stethoscope, Calculator, MessageSquareText, TrendingUp, ReceiptIndianRupee, Package, X, Trash2, Download, Upload, Briefcase, ScanLine, FileText, KeyRound } from 'lucide-react';
import { AppLogo } from './AppLogo';
import { dataService } from '../services/db';
import { isNativePlatform, saveAndShareNativeFile, utf8ToBase64 } from '../services/nativeUtils';
import { getStoredGeminiApiKey, setStoredGeminiApiKey, hasGeminiApiKey } from '../services/geminiService';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => getStoredGeminiApiKey());
  const [apiKeyConfigured, setApiKeyConfigured] = useState(() => hasGeminiApiKey());

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    setStoredGeminiApiKey(apiKeyInput);
    setApiKeyConfigured(hasGeminiApiKey());
    setShowApiKeyModal(false);
  };
  const navItems = [
    { to: "/", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { to: "/scanner", icon: <ScanLine size={20} />, label: "Smart Bird Scanner" },
    { to: "/planning", icon: <Briefcase size={20} />, label: "Business Planner" },
    { to: "/chicks", icon: <Bird size={20} />, label: "Flock Manager" },
    { to: "/resources", icon: <Package size={20} />, label: "Inventory & Resources" },
    { to: "/transactions", icon: <ReceiptIndianRupee size={20} />, label: "Sales & Expenses" },
    { to: "/invoices", icon: <FileText size={20} />, label: "Invoices & Billing" },
    { to: "/health", icon: <Stethoscope size={20} />, label: "Vaccine & Health" },
    { to: "/guides", icon: <ThermometerSun size={20} />, label: "Guides & Brooding" },
    { to: "/analytics", icon: <TrendingUp size={20} />, label: "Breed Analytics" },
    { to: "/sales", icon: <Calculator size={20} />, label: "Profit Calculator" },
    { to: "/ai-expert", icon: <MessageSquareText size={20} />, label: "Ask AI Expert" },
  ];

  const handleBackup = async () => {
      try {
          const dataStr = await dataService.exportDatabase();
          const fileName = `PoultryMitra_Backup_${new Date().toISOString().split('T')[0]}.json`;
          if (isNativePlatform()) {
              await saveAndShareNativeFile(fileName, utf8ToBase64(dataStr), 'Save or Share Farm Backup');
          } else {
              const targetStr = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
              const link = document.createElement('a');
              link.href = targetStr;
              link.download = fileName;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
          }
      } catch (err) {
          console.error("Backup failed", err);
      }
      if(window.innerWidth < 768) onClose();
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
          try {
              const json = JSON.parse(event.target?.result as string);
              dataService.importDatabase(json);
          } catch (error) {
              alert("Invalid backup file format.");
          }
      };
      reader.readAsText(file);
      if(window.innerWidth < 768) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] bg-orange-900 text-orange-50 shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:max-w-none md:pt-0 md:pb-0
      `}>
        <div className="p-6 border-b border-orange-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
              <AppLogo size={36} />
              <div>
                  <h1 className="text-lg font-bold text-white leading-none">PoultryMitra</h1>
                  <p className="text-[10px] text-orange-300 uppercase tracking-wider font-semibold mt-1">Farm Manager</p>
              </div>
          </div>
          {/* Mobile Close Button */}
          <button onClick={onClose} className="md:hidden text-orange-200 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => onClose()} // Close sidebar on mobile when link clicked
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-yellow-500 text-orange-950 font-bold' : 'hover:bg-orange-800 text-orange-100'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
          
          <div className="border-t border-orange-800 my-2 pt-2 space-y-2">
             <NavLink
              to="/trash"
              onClick={() => onClose()}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-red-900/50 text-white font-bold' : 'hover:bg-red-900/30 text-orange-200 hover:text-white'
                }`
              }
            >
              <Trash2 size={20} />
              <span>Trash & Recovery</span>
            </NavLink>

            <button
                onClick={() => {
                  setApiKeyInput(getStoredGeminiApiKey());
                  setShowApiKeyModal(true);
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-orange-800 text-orange-200 hover:text-white text-left"
            >
                <span className="flex items-center gap-3">
                  <KeyRound size={20} />
                  <span>AI API Key</span>
                </span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${apiKeyConfigured ? 'bg-green-500/20 text-green-200' : 'bg-yellow-500/20 text-yellow-200'}`}>
                  {apiKeyConfigured ? 'Set' : 'Missing'}
                </span>
            </button>

            <button
                onClick={handleBackup}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-orange-800 text-orange-200 hover:text-white text-left"
            >
                <Download size={20} />
                <span>Backup Data</span>
            </button>

            <div className="relative">
                <input
                    type="file"
                    accept=".json"
                    onChange={handleRestore}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    title="Restore Data from Backup"
                />
                <button
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-orange-800 text-orange-200 hover:text-white text-left pointer-events-none"
                >
                    <Upload size={20} />
                    <span>Restore Data</span>
                </button>
            </div>
          </div>
        </nav>
        
        <div className="p-4 border-t border-orange-800 text-xs text-center text-orange-300">
          v1.2.0 | Built for India 🇮🇳
        </div>
      </div>

      {showApiKeyModal && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-xl shadow-2xl w-full max-w-md p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                <KeyRound size={18} className="text-orange-600" /> Gemini AI API Key
              </h3>
              <button
                onClick={() => setShowApiKeyModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
                aria-label="Close API key settings"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-600 mb-4">
              Your key is stored only on this device in local storage and is never uploaded to any server or repository.
            </p>
            <form onSubmit={handleSaveApiKey} className="space-y-4">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="Paste your Gemini API key..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setApiKeyInput('');
                    setStoredGeminiApiKey('');
                    setApiKeyConfigured(hasGeminiApiKey());
                    setShowApiKeyModal(false);
                  }}
                  className="px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setShowApiKeyModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg"
                >
                  Save Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;