const fetchAndAppend = async function(targetElement, formElement) {
  const response = await fetch(formElement.action, {
    headers: {
      "Accept": " application/vnd.streamed-response+html,text/html,application/xhtml+xml"
    },
    method: formElement.method,
    body: new FormData(formElement)
  });

  if(response.ok) {
    response.textStream().pipeTo(targetElement.streamAppendHTMLUnsafe());
  }
}

const submitHandler = async function(event) {
  event.preventDefault()
  await fetchAndAppend(this.targetElement, event.target)
}

class StreamedResponse extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    if(!this.isConnected){ return }
    console.debug("HELLO")

    this.addEventListener(`submit`, submitHandler)
  }
  disconnectedCallback(){}

  get target() {
    return this.getAttribute(`target`)
  }

  get targetElement() {
    return document.getElementById(this.target) || this.closest(`stream-target`)
  }
}

if (!window.customElements.get('streamed-response')) {
  window.customElements.define('streamed-response', StreamedResponse);
}