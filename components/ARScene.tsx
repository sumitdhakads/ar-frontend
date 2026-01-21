'use client'

import { useEffect, useMemo } from 'react'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any
      'a-assets': any
      'a-camera': any
      'a-entity': any
      'a-plane': any
    }
  }
}

export default function ARScene() {
  // Read query parameters at render time
  const { mindFileUrl, videoFileUrl } = useMemo(() => {
    if (typeof window === 'undefined') {
      return { mindFileUrl: null, videoFileUrl: null }
    }
    const urlParams = new URLSearchParams(window.location.search)
    return {
      mindFileUrl: urlParams.get('mindfileurl'),
      videoFileUrl: urlParams.get('videourl')
    }
  }, [])

  // Default URLs
  const defaultMindFileUrl = 'https://storage.googleapis.com/ar-gifting-1d449.firebasestorage.app/images/test_1768909062707.mind'
  const defaultVideoFileUrl = 'https://storage.googleapis.com/ar-gifting-1d449.firebasestorage.app/videos/sumit_1768909062707.mp4'

  // Use query parameters if provided, otherwise use defaults
  const finalMindFileUrl = mindFileUrl || defaultMindFileUrl
  const finalVideoFileUrl = videoFileUrl || defaultVideoFileUrl

  useEffect(() => {
    // Wait for scripts to be loaded
    const initializeAR = () => {
      // Check if AFRAME is available
      if (typeof window === 'undefined' || !(window as any).AFRAME) {
        setTimeout(initializeAR, 100)
        return
      }

      const scene = document.querySelector('a-scene') as any
      const overlayVideo = document.querySelector('#overlay-video') as HTMLVideoElement

      // Log which URLs are being used
      if (mindFileUrl) {
        console.log('Using mind file from query:', mindFileUrl)
      } else {
        console.log('Using default mind file:', defaultMindFileUrl)
      }
      
      if (videoFileUrl) {
        console.log('Using video file from query:', videoFileUrl)
      } else {
        console.log('Using default video file:', defaultVideoFileUrl)
      }

      // Update URLs if query parameters were provided (to ensure they override any defaults)
      if (mindFileUrl && scene) {
        scene.setAttribute('mindar-image', `imageTargetSrc: ${mindFileUrl}; filterMinCF: 0.01; filterBeta: 0.001;`)
      }
      
      if (videoFileUrl && overlayVideo) {
        overlayVideo.setAttribute('src', videoFileUrl)
        overlayVideo.load() // Reload the video with new source
      }

      // Create status display
      const statusDisplay = document.createElement('div')
      statusDisplay.style.position = 'absolute'
      statusDisplay.style.top = '10px'
      statusDisplay.style.left = '10px'
      statusDisplay.style.color = 'white'
      statusDisplay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'
      statusDisplay.style.padding = '10px'
      statusDisplay.style.zIndex = '1000'
      document.body.appendChild(statusDisplay)

      if (scene) {
        scene.addEventListener('arReady', () => {
          console.log('MindAR is ready')
          statusDisplay.innerHTML = 'MindAR is ready'
          // Auto-start AR when ready
          if (scene.systems && scene.systems['mindar-image']) {
            scene.systems['mindar-image'].start().then(() => {
              statusDisplay.innerHTML = 'Scanning for targets...'
            })
          }
        })

        scene.addEventListener('arError', () => {
          console.log('MindAR failed to start')
          statusDisplay.innerHTML = 'MindAR failed to start'
        })
      }

      const overlayEntity = document.querySelector('#overlay-entity')

      // Attempt to play video on load (user interaction may be required)
      if (overlayVideo) {
        overlayVideo.play().catch(() => {
          console.log('Autoplay blocked. User interaction required.')
        })

        overlayVideo.addEventListener('loadeddata', () => {
          console.log('Overlay video loaded successfully')
        })

        overlayVideo.addEventListener('error', (e) => {
          console.error('Error loading video:', e)
        })
      }

      if (scene) {
        scene.addEventListener('targetFound', () => {
          console.log('Target found')
          statusDisplay.innerHTML = 'Target found!'
          if (overlayEntity) {
            overlayEntity.setAttribute('visible', 'true')
          }

          // Ensure video is playing and texture is updated
          if (overlayVideo) {
            overlayVideo.play()
          }
          if (overlayEntity && (overlayEntity as any).components && (overlayEntity as any).components.material) {
            (overlayEntity as any).components.material.material.map.needsUpdate = true
          }
        })

        scene.addEventListener('targetLost', () => {
          console.log('Target lost')
          statusDisplay.innerHTML = 'Target lost. Scanning...'
          if (overlayEntity) {
            overlayEntity.setAttribute('visible', 'false')
          }
          if (overlayVideo) {
            overlayVideo.pause()
          }
        })
      }

      // Camera adjustments (if needed)
      const camera = document.querySelector('a-camera')
      if (camera) {
        camera.setAttribute('position', '0 0 0')
        camera.setAttribute('look-controls-enabled', 'false')
        camera.setAttribute('camera', 'active: true')
      }
    }

    // Start initialization after a short delay to ensure DOM is ready
    const timer = setTimeout(initializeAR, 100)

    return () => {
      clearTimeout(timer)
      // Cleanup
      const statusDisplay = document.querySelector('div[style*="position: absolute"][style*="top: 10px"]')
      if (statusDisplay && statusDisplay.parentNode === document.body) {
        document.body.removeChild(statusDisplay)
      }
    }
  }, [mindFileUrl, videoFileUrl, defaultMindFileUrl, defaultVideoFileUrl])

  return (
    <a-scene 
      mindar-image={`imageTargetSrc: ${finalMindFileUrl};
      filterMinCF: 0.01;
      filterBeta: 0.001;`}
      color-space="sRGB" 
      embedded
      renderer="colorManagement: true, physicallyCorrectLights"
    >
      <a-assets>
        <img id="target-image" src="/assets/target-image.png" />
        <video 
          id="overlay-video" 
          src={finalVideoFileUrl}
          autoPlay 
          loop 
          muted 
          playsInline 
          crossOrigin="anonymous"
        />
      </a-assets>

      <a-camera position="0 0 0" look-controls-enabled="false"></a-camera>

      <a-entity id="overlay-entity" mindar-image-target="targetIndex: 0">
        <a-plane src="#overlay-video" width="1.2" height="1.77" position="0 0 0"></a-plane>
      </a-entity>
    </a-scene>
  )
}
