# How to Fix CORS for Firebase Storage Video

## Why it works in browser but not in AR app:
- **Direct browser access**: No CORS check (just typing URL in address bar)
- **AR app**: Your page is at `http://192.168.1.3:8080` trying to load video from `storage.googleapis.com` (different origin) → CORS blocks it

## Solution: Configure CORS on Firebase Storage

### Method 1: Using Google Cloud Console (Easiest - Recommended)

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/
   - Make sure you're logged in with the account that has access to your Firebase project

2. **Navigate to Cloud Storage:**
   - In the left sidebar, click **Cloud Storage** → **Buckets**
   - Or go directly to: https://console.cloud.google.com/storage/browser

3. **Find your bucket:**
   - Look for: `ar-gifting-1d449.firebasestorage.app`
   - Click on the bucket name to open it

4. **Configure CORS:**
   - Click on the **Configuration** tab at the top
   - Scroll down to find **CORS configuration** section
   - Click **Edit CORS configuration** button

5. **Add CORS configuration:**
   - Copy the entire contents of `cors.json` file:
   ```json
   [
     {
       "origin": ["*"],
       "method": ["GET", "HEAD"],
       "responseHeader": ["Content-Type", "Access-Control-Allow-Origin"],
       "maxAgeSeconds": 3600
     }
   ]
   ```
   - Paste it into the CORS configuration editor
   - Click **Save**

6. **Wait and test:**
   - Wait 10-30 seconds for changes to propagate
   - Refresh your AR app page (`http://192.168.1.3:8080`)
   - The video should now load!

### Method 2: Using gsutil (Command Line)

1. **Install Google Cloud SDK:**
   - Download from: https://cloud.google.com/sdk/docs/install
   - Or use PowerShell:
     ```powershell
     (New-Object Net.WebClient).DownloadFile("https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe", "$env:Temp\GoogleCloudSDKInstaller.exe")
     & $env:Temp\GoogleCloudSDKInstaller.exe
     ```

2. **Authenticate:**
   ```bash
   gcloud auth login
   ```

3. **Set your project:**
   ```bash
   gcloud config set project ar-gifting-1d449
   ```

4. **Apply CORS configuration:**
   ```bash
   gsutil cors set cors.json gs://ar-gifting-1d449.firebasestorage.app
   ```

### Method 3: Using Firebase CLI

```bash
firebase login
# Note: Firebase CLI doesn't directly support CORS, so use gsutil:
gsutil cors set cors.json gs://ar-gifting-1d449.firebasestorage.app
```

## Verify CORS is working:

You can test by checking the response headers:
```bash
curl -I -H "Origin: http://192.168.1.3:8080" https://storage.googleapis.com/ar-gifting-1d449.firebasestorage.app/videos/sumit_1768909062707.mp4
```

You should see `Access-Control-Allow-Origin: *` in the response headers.

## Important Notes:

- **For development**: Using `"origin": ["*"]` allows all origins (suitable for testing)
- **For production**: Consider restricting to specific domains:
  ```json
  "origin": ["https://yourdomain.com", "https://www.yourdomain.com"]
  ```
- Changes may take a few seconds to propagate
- Make sure your `index.html` has `crossorigin="anonymous"` on the video element (already set)
