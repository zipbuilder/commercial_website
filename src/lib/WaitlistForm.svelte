<form class="form" name="waitlist" method="POST" action="/success.html" data-netlify="true">
  <input type="hidden" name="form-name" value="waitlist">
  <div hidden>
    <label for="bot-field">Leave this field empty</label>
    <input id="bot-field" type="text" name="bot-field" autocomplete="off" tabindex="-1">
  </div>
  <div class="field field--full">
    <label for="name">Full name</label>
    <input id="name" type="text" name="name" autocomplete="name" required pattern=".*\S.*" aria-describedby="name-error">
    <p class="field__error" id="name-error" hidden>Enter your full name.</p>
  </div>
  <div class="field field--full">
    <label for="email">Email address</label>
    <input id="email" type="email" name="email" autocomplete="email" required aria-describedby="email-error">
    <p class="field__error" id="email-error" hidden>Enter a valid email address, including the @ sign.</p>
  </div>
  <div class="field field--full">
    <label for="company">Company <span class="muted">(optional)</span></label>
    <input id="company" type="text" name="company" autocomplete="organization">
  </div>
  <div class="btn-row">
    <button class="btn btn--primary" type="submit">Join the waitlist</button>
  </div>
  <p class="form__status" role="status" data-form-status></p>
</form>
