import { useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
    Upload,
    Zap,
    AlertTriangle,
    Database,
    RefreshCcw,
    ArrowLeft,
    ShieldCheck,
    Cpu,
    Camera,
    X
} from 'lucide-react'

const DiseasePredictor = () => {
    const { cropType } = useParams()
    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [showCamera, setShowCamera] = useState(false)
    const videoRef = useRef(null)
    const canvasRef = useRef(null)

    const analyzeImage = () => {
        if (!image) return
        setLoading(true)

        setTimeout(() => {
            const mockResults = {
                rice: {
                    disease: 'Bacterial Leaf Blight',
                    confidence: 98.4,
                    severity: 'High',
                    action: 'Implement localized bactericide application. Adjust irrigation to minimize splash dispersal.',
                    symptoms: ['Water-soaked lesion architecture', 'Yellowing chlorotic margins']
                },
                wheat: {
                    disease: 'Stem Rust Pathogen',
                    confidence: 96.2,
                    severity: 'Critical',
                    action: 'Immediate isolation of infected nodes. Calibrate fungicide dispersion protocols.',
                    symptoms: ['Brick-red pustule formations', 'Cellular structural degradation']
                },
                corn: {
                    disease: 'Maize Lethal Necrosis',
                    confidence: 94.8,
                    severity: 'High',
                    action: 'Remove and destroy infected plants. Control insect vectors like thrips and aphids.',
                    symptoms: ['Severe chlorosis', 'Necrosis of leaf margins']
                },
                potato: {
                    disease: 'Late Blight',
                    confidence: 97.5,
                    severity: 'Critical',
                    action: 'Apply appropriate fungicides. Improve field drainage and ensure certified seed usage.',
                    symptoms: ['Dark brown leaf spots', 'White mold on underside of leaves']
                },
                tomato: {
                    disease: 'Early Blight',
                    confidence: 95.1,
                    severity: 'Moderate',
                    action: 'Prune lower leaves to improve airflow. Use copper-based fungicides if symptoms persist.',
                    symptoms: ['Bullseye-shaped spots', 'Yellowing of older leaves']
                },
                sugarcane: {
                    disease: 'Red Rot',
                    confidence: 99.1,
                    severity: 'Critical',
                    action: 'Remove affected clumps immediately. Use disease-free setts for future planting and improve field drainage.',
                    symptoms: ['Reddish patches inside cane', 'Alcoholic smell from stalks', 'Yellowing of leaves']
                }
            }

            setResult(mockResults[cropType.toLowerCase()] || {
                disease: 'Optimal Health Detected',
                confidence: 42.0,
                severity: 'Stable',
                action: 'No intervention required. Continue standard monitoring protocols.',
                symptoms: ['Normal chlorophyll distribution']
            })
            setLoading(false)
        }, 2000)
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            setPreview(URL.createObjectURL(file))
            setResult(null)
        }
    }

    const startCamera = async () => {
        setShowCamera(true)
        setResult(null)
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            if (videoRef.current) {
                videoRef.current.srcObject = stream
            }
        } catch (err) {
            console.error("Camera access denied:", err)
            alert("Camera access denied or not available on this device.")
            setShowCamera(false)
        }
    }

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop())
        }
        setShowCamera(false)
    }

    const capturePhoto = () => {
        const video = videoRef.current
        const canvas = canvasRef.current
        if (video && canvas) {
            const context = canvas.getContext('2d')
            canvas.width = video.videoWidth
            canvas.height = video.videoHeight
            context.drawImage(video, 0, 0, canvas.width, canvas.height)

            canvas.toBlob((blob) => {
                const file = new File([blob], "captured_photo.jpg", { type: "image/jpeg" })
                setImage(file)
                setPreview(URL.createObjectURL(blob))
                stopCamera()
            }, 'image/jpeg')
        }
    }

    return (
        <div className="ai-container py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start mb-12 border-b border-slate-100 dark:border-slate-800 pb-10 gap-8">
                <div className="space-y-3">
                    <Link to="/" className="text-ai-primary hover:text-ai-primary/80 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 mb-6 transition-colors">
                        <ArrowLeft size={14} /> Back to Overview
                    </Link>
                    <span className="text-ai-primary font-bold text-[10px] uppercase tracking-[0.2em] block">Disease Diagnosis</span>
                    <h1 className="text-4xl font-black text-slate-800 dark:text-white uppercase italic tracking-tighter">
                        {cropType} <span className="text-slate-300 dark:text-slate-700">Analysis</span>
                    </h1>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-2xl flex items-center gap-4">
                    <div className="w-2 h-2 bg-ai-primary rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Ready to Help</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Scanner Interface */}
                <div className="space-y-8">
                    <div className="bg-slate-50 dark:bg-gray-900 border-2 border-dashed border-slate-200 dark:border-gray-700 rounded-[2.5rem] py-12 flex flex-col items-center justify-center text-center relative group hover:border-ai-primary/50 dark:hover:border-ai-primary/30 hover:bg-ai-primary/[0.02] dark:hover:bg-ai-primary/5 transition-all duration-500 overflow-hidden shadow-sm">

                        {showCamera ? (
                            <div className="w-full h-full flex flex-col items-center gap-6 px-6">
                                <div className="relative w-full aspect-square max-w-sm overflow-hidden rounded-3xl border-4 border-white dark:border-gray-800 shadow-xl bg-black">
                                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                                    <button onClick={stopCamera} className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all">
                                        <X size={20} />
                                    </button>
                                </div>
                                <button onClick={capturePhoto} className="ai-btn-primary px-10 h-14 rounded-2xl">
                                    <Camera size={20} /> Capture Frame
                                </button>
                                <canvas ref={canvasRef} className="hidden" />
                            </div>
                        ) : preview ? (
                            <div className="space-y-6">
                                <img src={preview} alt="Scan preview" className="w-64 h-64 object-cover rounded-3xl border-4 border-white dark:border-gray-800 shadow-xl mx-auto" />
                                <div className="flex gap-4 justify-center">
                                    <button onClick={() => setPreview(null)} className="text-[10px] font-bold text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-gray-300 uppercase tracking-widest transition-colors">
                                        Remove Photo
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 px-6">
                                <div className="p-8 rounded-[2rem] bg-white dark:bg-gray-800 text-slate-300 dark:text-gray-400 mx-auto w-fit group-hover:scale-110 group-hover:bg-ai-primary/10 dark:group-hover:bg-ai-primary/20 group-hover:text-ai-primary transition-all duration-500 border border-slate-100 dark:border-gray-700 shadow-sm">
                                    <Upload size={48} />
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-gray-100 uppercase italic">Upload Image</h3>
                                        <p className="text-xs text-slate-400 dark:text-gray-500 font-medium tracking-wide mt-2">Please upload a clear photo of the leaf or stem</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <label className="ai-btn-primary cursor-pointer">
                                            <Upload size={16} /> Upload Photo
                                            <input type="file" onChange={handleImageChange} className="hidden" accept="image/*" />
                                        </label>
                                        <button onClick={startCamera} className="ai-btn-secondary">
                                            <Camera size={16} /> Capture Photo
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {preview && !loading && !result && (
                        <button onClick={analyzeImage} className="w-full bg-ai-primary text-white h-16 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] hover:brightness-110 shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                            <Zap className="w-5 h-5 fill-white" /> Start Analysis
                        </button>
                    )}

                    {loading && (
                        <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-[2rem] py-16 flex flex-col items-center space-y-6">
                            <Cpu className="w-12 h-12 text-ai-primary animate-spin" />
                            <span className="text-[10px] font-bold text-ai-primary uppercase tracking-[0.2em]">Analyzing Image...</span>
                        </div>
                    )}
                </div>

                {/* Processing Results */}
                <div className="space-y-8">
                    {!result ? (
                        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-16 h-full flex flex-col items-center justify-center text-center opacity-60">
                            <Database className="w-16 h-16 text-slate-200 dark:text-slate-700 mb-8" />
                            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em]">Waiting for Photo</h4>
                        </div>
                    ) : (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <ShieldCheck size={80} className="text-ai-primary" />
                                </div>

                                <div className="flex justify-between items-start mb-10 border-b border-slate-100 dark:border-slate-800 pb-8 relative z-10">
                                    <div>
                                        <span className="text-[10px] font-bold text-ai-primary uppercase tracking-[0.2em]">Analysis Result</span>
                                        <h2 className="text-3xl font-black text-slate-800 dark:text-white uppercase italic tracking-tighter mt-2">{result.disease}</h2>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-4xl font-black text-ai-primary leading-none tracking-tighter">{result.confidence}%</div>
                                        <div className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-2">Accuracy</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 mb-10 relative z-10">
                                    <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                                        <div className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Severity</div>
                                        <div className={`text-lg font-black uppercase italic ${result.severity === 'Critical' || result.severity === 'High' ? 'text-red-500' : 'text-ai-primary'}`}>
                                            {result.severity}
                                        </div>
                                    </div>
                                    <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                                        <div className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Status</div>
                                        <div className="text-lg font-black text-slate-800 dark:text-slate-200 uppercase italic">Verified</div>
                                    </div>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <h4 className="text-[10px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-[0.2em] flex items-center gap-3">
                                        <AlertTriangle className="w-4 h-4 text-ai-primary" /> Recommended Action
                                    </h4>
                                    <div className="p-6 bg-ai-primary/5 border border-ai-primary/10 rounded-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium italic">
                                        {result.action}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8">
                                <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">Visible Symptoms</h4>
                                <div className="space-y-4">
                                    {result.symptoms.map((s, i) => (
                                        <div key={i} className="flex items-center gap-4 group">
                                            <div className="w-1.5 h-1.5 bg-ai-primary rounded-full"></div>
                                            <span className="text-sm font-medium text-slate-500 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white transition-colors">{s}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button onClick={() => { setResult(null); setPreview(null); setImage(null) }} className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-400 h-16 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition-all flex items-center justify-center gap-3">
                                <RefreshCcw className="w-4 h-4" /> Start New Analysis
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DiseasePredictor
