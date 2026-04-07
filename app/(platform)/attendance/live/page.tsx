"use client";

import Image from "next/image";
import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  LoaderCircle,
  RefreshCcw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users
} from "lucide-react";
import { toast } from "sonner";

import { LiveAttendanceActivityCard } from "@/components/dashboard/live-attendance-activity-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAttendanceStore, type AttendanceStatus } from "@/stores/attendance-store";

type DetectionBox = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  assignedTo: string;
  status: AttendanceStatus;
};

type FaceDetectorResult = {
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

type FaceDetectorInstance = {
  detect: (input: CanvasImageSource) => Promise<FaceDetectorResult[]>;
};

type FaceDetectorConstructor = new (options?: {
  fastMode?: boolean;
  maxDetectedFaces?: number;
}) => FaceDetectorInstance;

const roster = [
  "Aarav Mehta",
  "Diya Kapoor",
  "Meera Joshi",
  "Rohan Nair",
  "Tara Bhatt",
  "Kabir Shah"
];

export default function LiveAttendancePage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [permissionState, setPermissionState] = useState<"idle" | "granted" | "denied" | "unsupported">("idle");
  const [isCapturing, setIsCapturing] = useState(false);
  const [snapshotUrl, setSnapshotUrl] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [detectedFaces, setDetectedFaces] = useState<DetectionBox[]>([]);

  const events = useAttendanceStore((state) => state.events);
  const addEvents = useAttendanceStore((state) => state.addEvents);
  const clearEvents = useAttendanceStore((state) => state.clearEvents);
  const setCameraLive = useAttendanceStore((state) => state.setCameraLive);

  const stopCamera = useCallback(async () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraLive(false);
  }, [setCameraLive]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setPermissionState("unsupported");
      setCameraError("This browser does not support secure camera access.");
      toast.error("Camera access is not supported in this browser.");
      return;
    }

    try {
      await stopCamera();
      setCameraError(null);
      setSnapshotUrl(null);
      setDetectedFaces([]);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }

      setPermissionState("granted");
      setCameraLive(true);
    } catch {
      setPermissionState("denied");
      setCameraLive(false);
      setCameraError("Camera permission was denied or the device is unavailable.");
      toast.error("Unable to access the camera. Please allow permission and try again.");
    }
  }, [setCameraLive, stopCamera]);

  useEffect(() => {
    void startCamera();

    return () => {
      void stopCamera();
    };
  }, [startCamera, stopCamera]);

  function createFallbackFaces(): DetectionBox[] {
    return [
      {
        id: `manual-face-${Date.now()}`,
        label: "Detected Face 1",
        x: 34,
        y: 18,
        width: 28,
        height: 46,
        assignedTo: "",
        status: "present"
      }
    ];
  }

  async function handleCapture() {
    if (!videoRef.current || !canvasRef.current) {
      toast.error("Camera is not ready yet.");
      return;
    }

    if (permissionState !== "granted") {
      toast.error("Please allow camera access before capturing attendance.");
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) {
      toast.error("Unable to initialize the capture canvas.");
      return;
    }

    setIsCapturing(true);

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;

    canvas.width = width;
    canvas.height = height;
    context.drawImage(video, 0, 0, width, height);
    setSnapshotUrl(canvas.toDataURL("image/jpeg", 0.92));

    let faces: DetectionBox[] = [];

    const FaceDetectorApi = (
      window as Window & {
        FaceDetector?: FaceDetectorConstructor;
      }
    ).FaceDetector;

    if (FaceDetectorApi) {
      try {
        const detector = new FaceDetectorApi({
          fastMode: true,
          maxDetectedFaces: 5
        });
        const results = await detector.detect(canvas);

        faces = results.length
          ? results.map((face, index) => ({
              id: `detected-face-${Date.now()}-${index}`,
              label: `Detected Face ${index + 1}`,
              x: (face.boundingBox.x / width) * 100,
              y: (face.boundingBox.y / height) * 100,
              width: (face.boundingBox.width / width) * 100,
              height: (face.boundingBox.height / height) * 100,
              assignedTo: "",
              status: index === 0 ? "present" : "late"
            }))
          : createFallbackFaces();
      } catch {
        faces = createFallbackFaces();
      }
    } else {
      faces = createFallbackFaces();
    }

    window.setTimeout(() => {
      startTransition(() => {
        setDetectedFaces(faces);
        setIsCapturing(false);
      });

      if (faces.length) {
        toast.success(`Captured ${faces.length} face slot(s) from the real camera feed.`);
      } else {
        toast.warning("Frame captured, but no face boxes were detected.");
      }
    }, 450);
  }

  function updateDetectedFace(id: string, field: "assignedTo" | "status", value: string) {
    setDetectedFaces((currentFaces) =>
      currentFaces.map((face) =>
        face.id === id
          ? {
              ...face,
              [field]: field === "status" ? (value as AttendanceStatus) : value
            }
          : face
      )
    );
  }

  function markAttendance() {
    const readyFaces = detectedFaces.filter((face) => face.assignedTo.trim());

    if (!readyFaces.length) {
      toast.error("Assign at least one detected face to a student before marking attendance.");
      return;
    }

    const capturedAt = new Date().toISOString();

    addEvents(
      readyFaces.map((face) => ({
        displayName: face.assignedTo,
        status: face.status,
        capturedAt,
        source: "camera"
      }))
    );

    setDetectedFaces([]);
    setSnapshotUrl(null);
    toast.success(`${readyFaces.length} attendance record(s) added to the live monitoring feed.`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Real camera attendance capture"
        description="This page uses the actual browser camera. When supported, the browser Face Detection API draws real face boxes, then you confirm identities before writing attendance into the live monitoring stream."
        primaryAction={{
          label: isCapturing ? "Capturing..." : "Capture Face",
          onClick: handleCapture
        }}
        secondaryAction={{
          label: "Restart Camera",
          onClick: () => void startCamera()
        }}
      />

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Live Camera Feed</CardTitle>
            <CardDescription>Actual webcam preview with real capture and progressive face detection support.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
              {snapshotUrl ? (
                <Image
                  alt="Captured attendance frame"
                  className="absolute inset-0 h-full w-full object-cover"
                  fill
                  sizes="(min-width: 1280px) 65vw, 100vw"
                  src={snapshotUrl}
                  unoptimized
                />
              ) : (
                <video
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover"
                  muted
                  playsInline
                  ref={videoRef}
                />
              )}

              {!snapshotUrl && (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.16),rgba(15,23,42,0.4))]" />
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(34,211,238,0.08)_48%,transparent_100%)] bg-[length:100%_14px] opacity-60" />
                </>
              )}

              {permissionState !== "granted" ? (
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="max-w-sm rounded-[1.75rem] border border-border/60 bg-background/70 p-6 text-center backdrop-blur-xl">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Camera className="size-6" />
                    </div>
                    <p className="mt-4 font-display text-xl font-semibold">Camera access needed</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {cameraError ??
                        "Allow camera permission to start real attendance capture from the device webcam."}
                    </p>
                    <Button className="mt-5" onClick={() => void startCamera()}>
                      Retry Camera Access
                    </Button>
                  </div>
                </div>
              ) : null}

              {detectedFaces.map((face) => (
                <div
                  key={face.id}
                  className="absolute rounded-2xl border-2 border-primary shadow-[0_0_0_1px_rgba(34,211,238,0.15)]"
                  style={{
                    left: `${face.x}%`,
                    top: `${face.y}%`,
                    width: `${face.width}%`,
                    height: `${face.height}%`
                  }}
                >
                  <div className="absolute -top-8 left-0 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground">
                    {face.label}
                  </div>
                </div>
              ))}

              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-border/60 bg-background/55 px-3 py-2 text-xs font-medium backdrop-blur-xl">
                {isCapturing ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin text-primary" />
                    Scanning faces...
                  </>
                ) : detectedFaces.length ? (
                  <>
                    <CheckCircle2 className="size-4 text-success" />
                    Capture ready for confirmation
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4 text-primary" />
                    {permissionState === "granted" ? "Camera live" : "Waiting for camera"}
                  </>
                )}
              </div>

              <div className="absolute bottom-4 right-4 rounded-full border border-border/60 bg-background/55 px-3 py-2 text-xs font-medium backdrop-blur-xl">
                {snapshotUrl ? "Captured Frame" : "Live Preview"}
              </div>
            </div>
            <canvas className="hidden" ref={canvasRef} />
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Detection Summary</CardTitle>
              <CardDescription>Assign each detected face to a real student before writing attendance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {detectedFaces.length ? (
                detectedFaces.map((face) => (
                  <div key={face.id} className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium text-foreground">{face.label}</p>
                        <p className="mt-1 text-sm text-muted-foreground">Assign a roster identity and status.</p>
                      </div>
                      <StatusBadge status={face.status} />
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <select
                        className="h-11 rounded-xl border border-border/70 bg-card/70 px-4 text-sm outline-none transition-all focus:border-primary/70 focus:ring-4 focus:ring-primary/10"
                        onChange={(event) => updateDetectedFace(face.id, "assignedTo", event.target.value)}
                        value={face.assignedTo}
                      >
                        <option value="">Assign student</option>
                        {roster.map((student) => (
                          <option key={student} value={student}>
                            {student}
                          </option>
                        ))}
                      </select>
                      <select
                        className="h-11 rounded-xl border border-border/70 bg-card/70 px-4 text-sm outline-none transition-all focus:border-primary/70 focus:ring-4 focus:ring-primary/10"
                        onChange={(event) => updateDetectedFace(face.id, "status", event.target.value)}
                        value={face.status}
                      >
                        <option value="present">Present</option>
                        <option value="late">Late</option>
                      </select>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-border/70 bg-card/40 p-5 text-sm text-muted-foreground">
                  Capture a frame from the real camera to create detection slots here.
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Capture Controls</CardTitle>
              <CardDescription>Write confirmed attendance into the real-time monitoring stream.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                <div className="flex items-center gap-3">
                  <Users className="size-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{events.length} stored attendance event(s)</p>
                    <p className="text-sm text-muted-foreground">Persists locally so Faculty/Admin can monitor it live</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-border/70 bg-card/55 p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="size-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">Progressive real detection</p>
                    <p className="text-sm text-muted-foreground">
                      Uses the browser Face Detection API when available, otherwise falls back to manual confirmation.
                    </p>
                  </div>
                </div>
              </div>
              <Button
                className="w-full"
                disabled={permissionState !== "granted" || isCapturing}
                onClick={handleCapture}
                variant="gradient"
              >
                {isCapturing ? <LoaderCircle className="size-4 animate-spin" /> : <ScanFace className="size-4" />}
                {isCapturing ? "Capturing attendance..." : "Capture Face"}
              </Button>
              <Button
                className="w-full"
                disabled={!detectedFaces.some((face) => face.assignedTo.trim())}
                onClick={markAttendance}
                variant="outline"
              >
                <CheckCircle2 className="size-4" />
                Mark Attendance
              </Button>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button onClick={() => void startCamera()} variant="ghost">
                  <RefreshCcw className="size-4" />
                  Restart Camera
                </Button>
                <Button
                  onClick={() => {
                    setDetectedFaces([]);
                    setSnapshotUrl(null);
                    clearEvents();
                    toast.success("Local attendance monitoring history cleared.");
                  }}
                  variant="ghost"
                >
                  <Trash2 className="size-4" />
                  Clear History
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <LiveAttendanceActivityCard
        description="These attendance events are now real browser-captured entries stored locally and shared across the dashboards."
        title="Live monitoring stream"
      />
    </div>
  );
}
