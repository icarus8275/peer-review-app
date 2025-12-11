# WordPress Integration Guide

Three methods to integrate your Peer Review application with WordPress.

## Method 1: Simple Menu Link (Easiest)

### Steps:
1. Log into WordPress admin
2. Go to **Appearance > Menus**
3. Click "Custom Links"
4. Add:
   - URL: `https://your-app-url.vercel.app`
   - Link Text: `Peer Review System`
5. Add to your menu and save

**Pros**: Simple, no technical knowledge required
**Cons**: Opens in same window (consider adding `target="_blank"`)

---

## Method 2: Iframe Embed (Recommended)

### Steps:

1. **Create a New Page** in WordPress
2. **Switch to HTML/Code Editor** (not visual editor)
3. **Paste this code**:

```html
<style>
  .peer-review-container {
    width: 100%;
    max-width: 1400px;
    margin: 2rem auto;
  }
  
  .peer-review-iframe {
    width: 100%;
    height: 900px;
    border: none;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
  
  @media (max-width: 768px) {
    .peer-review-iframe {
      height: 800px;
    }
  }
</style>

<div class="peer-review-container">
  <iframe 
    src="https://your-app-url.vercel.app" 
    class="peer-review-iframe"
    title="Peer Review System"
    loading="lazy">
  </iframe>
</div>
```

4. **Replace** `https://your-app-url.vercel.app` with your actual deployed URL
5. **Publish** the page

**Pros**: Seamless integration, looks native
**Cons**: Iframe limitations (scrolling, mobile)

---

## Method 3: WordPress Plugin (Advanced)

Create a custom plugin for better integration.

### Create the Plugin

1. **Access your WordPress files** via FTP or hosting control panel
2. **Navigate to**: `wp-content/plugins/`
3. **Create folder**: `peer-review-integration`
4. **Create file**: `peer-review-integration.php` with this content:

```php
<?php
/**
 * Plugin Name: Peer Review Integration
 * Description: Integrates the Team Work Peer Review System
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yoursite.com
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

class PeerReviewIntegration {
    
    private $app_url = 'https://your-app-url.vercel.app';
    
    public function __construct() {
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_shortcode('peer_review', array($this, 'render_shortcode'));
        add_action('admin_init', array($this, 'register_settings'));
    }
    
    // Add admin menu
    public function add_admin_menu() {
        add_menu_page(
            'Peer Review',
            'Peer Review',
            'read',
            'peer-review-system',
            array($this, 'render_admin_page'),
            'dashicons-groups',
            30
        );
    }
    
    // Register settings
    public function register_settings() {
        register_setting('peer_review_settings', 'peer_review_app_url');
    }
    
    // Render admin page
    public function render_admin_page() {
        ?>
        <div class="wrap">
            <h1>Peer Review System</h1>
            
            <form method="post" action="options.php">
                <?php settings_fields('peer_review_settings'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row">
                            <label for="peer_review_app_url">Application URL</label>
                        </th>
                        <td>
                            <input 
                                type="url" 
                                id="peer_review_app_url" 
                                name="peer_review_app_url" 
                                value="<?php echo esc_attr(get_option('peer_review_app_url', $this->app_url)); ?>"
                                class="regular-text"
                            />
                            <p class="description">Enter your deployed Peer Review app URL</p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>
            
            <hr>
            
            <h2>How to Use</h2>
            <p>Add the shortcode <code>[peer_review]</code> to any page or post to display the Peer Review system.</p>
            
            <h3>Preview</h3>
            <?php echo $this->render_shortcode(); ?>
        </div>
        <?php
    }
    
    // Render shortcode
    public function render_shortcode($atts = array()) {
        $atts = shortcode_atts(array(
            'height' => '900px',
            'width' => '100%'
        ), $atts);
        
        $url = get_option('peer_review_app_url', $this->app_url);
        
        $output = sprintf(
            '<div class="peer-review-wrapper" style="max-width: 1400px; margin: 0 auto;">
                <iframe 
                    src="%s" 
                    width="%s" 
                    height="%s" 
                    frameborder="0"
                    style="border: none; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);"
                    title="Peer Review System">
                </iframe>
            </div>',
            esc_url($url),
            esc_attr($atts['width']),
            esc_attr($atts['height'])
        );
        
        return $output;
    }
}

// Initialize plugin
new PeerReviewIntegration();
```

5. **Save the file**
6. **Update the URL**: Change `https://your-app-url.vercel.app` to your actual URL

### Activate the Plugin

1. Go to WordPress Admin > **Plugins**
2. Find "Peer Review Integration"
3. Click **Activate**

### Use the Shortcode

Add `[peer_review]` to any page or post:

```
[peer_review]

or with custom height:

[peer_review height="1000px"]
```

---

## Method 4: Elementor Integration (For Elementor Users)

1. Edit page with Elementor
2. Add **HTML** widget
3. Paste:

```html
<iframe 
  src="https://your-app-url.vercel.app" 
  width="100%" 
  height="900px" 
  style="border: none; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
</iframe>
```

4. Adjust height as needed
5. Publish

---

## Method 5: Direct PHP Integration (Advanced)

For theme customization, add to your theme's `page-peer-review.php`:

```php
<?php
/**
 * Template Name: Peer Review Page
 */

get_header();
?>

<div class="peer-review-page" style="padding: 2rem 0;">
    <div class="container">
        <iframe 
            src="https://your-app-url.vercel.app" 
            width="100%" 
            height="900px" 
            frameborder="0"
            style="border: none; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);"
            title="Peer Review System">
        </iframe>
    </div>
</div>

<?php get_footer(); ?>
```

Then create a new page and select "Peer Review Page" as the template.

---

## Styling Tips

### Match WordPress Theme

Add this CSS to WordPress Customizer (Appearance > Customize > Additional CSS):

```css
.peer-review-container {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.peer-review-iframe {
  width: 100%;
  min-height: 900px;
  border: none;
  border-radius: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .peer-review-container {
    padding: 1rem;
  }
  
  .peer-review-iframe {
    min-height: 800px;
  }
}
```

### Remove WordPress Header/Footer for Iframe

If you want the peer review page to be fullscreen without WordPress theme:

1. Create `page-fullwidth.php` in your theme:

```php
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
    <style>
        body { margin: 0; padding: 0; }
        .fullwidth-iframe { 
            width: 100vw; 
            height: 100vh; 
            border: none; 
        }
    </style>
</head>
<body>
    <iframe 
        src="https://your-app-url.vercel.app" 
        class="fullwidth-iframe"
        title="Peer Review System">
    </iframe>
    <?php wp_footer(); ?>
</body>
</html>
```

2. Create a page and select this template

---

## Security Considerations

### Cross-Origin Issues

If you encounter CORS errors:

1. **In Vercel**, add to `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "ALLOW-FROM https://yourwordpresssite.com"
        }
      ]
    }
  ]
}
```

2. **In Firebase Hosting**, add to `firebase.json`:
```json
{
  "hosting": {
    "headers": [
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Frame-Options",
            "value": "ALLOW-FROM https://yourwordpresssite.com"
          }
        ]
      }
    ]
  }
}
```

---

## QR Code Integration (Bonus)

Generate QR codes for easy mobile access:

### Using Plugin Method:

Add to your plugin PHP file:

```php
public function generate_qr_code() {
    $url = get_option('peer_review_app_url', $this->app_url);
    $qr_api = 'https://api.qrserver.com/v1/create-qr-code/';
    $qr_url = $qr_api . '?size=300x300&data=' . urlencode($url);
    
    return '<div style="text-align: center;">
        <img src="' . esc_url($qr_url) . '" alt="QR Code for Peer Review" />
        <p>Scan to access Peer Review System</p>
    </div>';
}
```

Add shortcode: `[peer_review_qr]`

---

## Testing Integration

1. Clear WordPress cache
2. Clear browser cache
3. Test on:
   - Desktop browser
   - Mobile browser
   - Different WordPress themes
   - Incognito/private mode

---

## Common Issues

**Iframe not displaying**:
- Check browser console for errors
- Verify the URL is correct
- Check X-Frame-Options headers

**Styling conflicts**:
- Use iframe method to isolate styles
- Or add `!important` to critical CSS rules

**Mobile display issues**:
- Make iframe height responsive
- Test on actual devices
- Consider making iframe height vh-based

---

## Recommended Approach

For best results:
1. Deploy app to Vercel (fast, reliable)
2. Use WordPress Plugin method (Method 3)
3. Create a dedicated page template
4. Add QR code for mobile access
5. Include link in main navigation

This provides maximum flexibility and best user experience!

