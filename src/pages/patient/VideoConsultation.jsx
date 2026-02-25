import { useState } from 'react';
import { FiVideo, FiMic, FiPhone, FiMessageCircle } from 'react-icons/fi';
import Button from '../../components/ui/Button';

export default function VideoConsultation() {
  const [inCall, setInCall] = useState(false);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Video Consultation</h1>
      {!inCall ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 max-w-lg">
          <p className="text-gray-600 mb-4">Start or join a consultation. This is a mock UI—no real video.</p>
          <div className="flex gap-3">
            <Button onClick={() => setInCall(true)} className="inline-flex items-center gap-2">
              <FiVideo className="w-5 h-5" /> Start consultation
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-gray-900 rounded-xl overflow-hidden aspect-video max-w-4xl mx-auto relative">
          <div className="absolute inset-0 flex items-center justify-center text-white/80">
            <div className="text-center">
              <FiVideo className="w-16 h-16 mx-auto mb-2 opacity-50" />
              <p>Consultation in progress (mock)</p>
              <p className="text-sm mt-1">Dr. Sarah Chen</p>
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <button type="button" className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white">
              <FiMic className="w-5 h-5" />
            </button>
            <button type="button" className="p-3 rounded-full bg-red-500 hover:bg-red-600 text-white" onClick={() => setInCall(false)}>
              <FiPhone className="w-5 h-5 rotate-[135deg]" />
            </button>
            <button type="button" className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white">
              <FiMessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
