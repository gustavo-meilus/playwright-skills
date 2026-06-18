# Video Recording

Use video recording for demos, motion bugs, and review evidence.

Do not use arbitrary timeout sleeps to create pacing. Prefer explicit visual chapters and action annotations.

```bash
playwright-cli video-start demo.webm
playwright-cli video-chapter "Open checkout" --description="Navigate to checkout"
playwright-cli click "getByRole('link', { name: 'Checkout' })"
playwright-cli video-chapter "Submit payment" --description="Submit safe fixture payment data"
playwright-cli click "getByRole('button', { name: 'Pay' })"
playwright-cli video-stop
```
