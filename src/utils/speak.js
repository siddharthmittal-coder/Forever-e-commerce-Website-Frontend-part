export const speak = (text) =>{
  window.speechSynthesis.cancel()
  const speech = new SpeechSynthesisUtterance(text)
  speech.lang = "en-US"
  window.speechSynthesis.speak(speech)
}