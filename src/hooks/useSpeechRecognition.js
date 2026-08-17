import { useCallback, useEffect, useRef, useState } from "react";
import { normalizeTranscript } from "../utils/textUtils";

function mapSpeechError(errorCode) {
  if (errorCode === "not-allowed" || errorCode === "service-not-allowed") {
    return "Microphone access was denied. Please allow microphone access and try again.";
  }

  if (errorCode === "audio-capture") {
    return "No microphone was detected. Connect a microphone and try again.";
  }

  if (errorCode === "network") {
    return "Speech recognition lost its connection. Please try again.";
  }

  if (errorCode === "no-speech") {
    return "No speech was detected. Try speaking a little closer to the microphone.";
  }

  return "Speech recognition ran into a problem. Please try again.";
}

function useSpeechRecognition() {
  const recognitionRef = useRef(null);
  const shouldContinueRef = useRef(false);
  const finalTranscriptRef = useRef("");
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState("");
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return undefined;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setError("");
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let finalText = finalTranscriptRef.current;
      let interimText = "";

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const nextText = result[0]?.transcript ?? "";

        if (result.isFinal) {
          finalText = normalizeTranscript(`${finalText} ${nextText}`);
        } else {
          interimText = `${interimText} ${nextText}`;
        }
      }

      finalTranscriptRef.current = finalText;
      setTranscript(normalizeTranscript(`${finalText} ${interimText}`));
    };

    recognition.onerror = (event) => {
      setError(mapSpeechError(event.error));

      if (event.error !== "no-speech") {
        shouldContinueRef.current = false;
      }
    };

    recognition.onend = () => {
      setIsListening(false);

      if (shouldContinueRef.current) {
        try {
          recognition.start();
        } catch {
          shouldContinueRef.current = false;
        }
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldContinueRef.current = false;
      recognition.onstart = null;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.stop();
    };
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setIsSupported(false);
      return;
    }

    setError("");
    shouldContinueRef.current = true;

    try {
      recognitionRef.current.start();
    } catch {
      setError("Speech recognition is already running. Please try again in a moment.");
    }
  }, []);

  const stopListening = useCallback(() => {
    shouldContinueRef.current = false;
    recognitionRef.current?.stop();
  }, []);

  const resetTranscript = useCallback(() => {
    finalTranscriptRef.current = "";
    setTranscript("");
    setError("");
  }, []);

  const setTranscriptManually = useCallback((value) => {
    finalTranscriptRef.current = value;
    setTranscript(value);
  }, []);

  return {
    transcript,
    isListening,
    startListening,
    stopListening,
    resetTranscript,
    setTranscript: setTranscriptManually,
    error,
    isSupported,
  };
}

export default useSpeechRecognition;
