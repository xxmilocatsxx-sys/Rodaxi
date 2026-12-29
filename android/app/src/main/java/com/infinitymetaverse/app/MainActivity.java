package com.infinitymetaverse.app;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

public class MainActivity extends Activity {
    private static final String BASE = "https://rodaxi.rodaxi.workers.dev/";
    private static final int BG = Color.rgb(12, 16, 28);
    private static final int BAR = Color.rgb(20, 26, 43);
    private static final int ACCENT = Color.rgb(55, 145, 255);
    private WebView webView;
    private LinearLayout navBar;
    private TextView titleView;
    private String currentTab = "Home";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(BG);
        getWindow().setNavigationBarColor(BAR);
        getWindow().getDecorView().setSystemUiVisibility(0);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(BG);

        LinearLayout toolbar = new LinearLayout(this);
        toolbar.setGravity(Gravity.CENTER_VERTICAL);
        toolbar.setPadding(dp(18), dp(10), dp(14), dp(10));
        toolbar.setBackgroundColor(BAR);

        TextView brand = new TextView(this);
        brand.setText("RODAXI");
        brand.setTextColor(Color.WHITE);
        brand.setTextSize(21);
        brand.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        toolbar.addView(brand, new LinearLayout.LayoutParams(0, dp(42), 1));

        Button profile = makeButton("Profile", false);
        profile.setOnClickListener(v -> openPage("Profile", "account.html"));
        toolbar.addView(profile, new LinearLayout.LayoutParams(dp(92), dp(40)));
        root.addView(toolbar);

        FrameLayout content = new FrameLayout(this);
        content.setBackgroundColor(BG);
        webView = new WebView(this);
        webView.setBackgroundColor(BG);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient());
        content.addView(webView, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ));
        root.addView(content, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, 0, 1
        ));

        navBar = new LinearLayout(this);
        navBar.setOrientation(LinearLayout.HORIZONTAL);
        navBar.setGravity(Gravity.CENTER);
        navBar.setPadding(dp(4), dp(7), dp(4), dp(7));
        navBar.setBackgroundColor(BAR);
        root.addView(navBar, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, dp(64)
        ));

        setContentView(root);
        buildNavigation();
        if (savedInstanceState != null && webView.restoreState(savedInstanceState) != null) {
            // Restored WebView state; keep the native app navigation visible.
        } else {
            openPage("Home", "index.html");
        }
    }

    private void buildNavigation() {
        navBar.removeAllViews();
        addNav("Home", "⌂", "index.html");
        addNav("Games", "▶", "games.html");
        addNav("Avatar", "◇", "avatar.html");
        addNav("Items", "▦", "catalog.html");
        addNav("Events", "★", null);
    }

    private void addNav(String label, String symbol, String path) {
        LinearLayout item = new LinearLayout(this);
        item.setOrientation(LinearLayout.VERTICAL);
        item.setGravity(Gravity.CENTER);
        item.setPadding(dp(2), dp(2), dp(2), dp(2));
        TextView icon = new TextView(this);
        icon.setText(symbol);
        icon.setTextSize(21);
        icon.setGravity(Gravity.CENTER);
        icon.setTextColor(label.equals(currentTab) ? ACCENT : Color.LTGRAY);
        TextView text = new TextView(this);
        text.setText(label);
        text.setTextSize(10);
        text.setGravity(Gravity.CENTER);
        text.setTextColor(label.equals(currentTab) ? ACCENT : Color.LTGRAY);
        item.addView(icon);
        item.addView(text);
        item.setOnClickListener(v -> {
            if ("Events".equals(label)) {
                showEventsNotice();
            } else {
                openPage(label, path);
            }
        });
        navBar.addView(item, new LinearLayout.LayoutParams(0, dp(50), 1));
    }

    private void openPage(String tab, String path) {
        currentTab = tab;
        buildNavigation();
        titleView = null;
        webView.setVisibility(View.VISIBLE);
        webView.loadUrl(BASE + path);
    }

    private void showEventsNotice() {
        currentTab = "Events";
        buildNavigation();
        webView.loadDataWithBaseURL(BASE,
            "<!doctype html><html><head><meta name='viewport' content='width=device-width,initial-scale=1'>" +
            "<style>body{margin:0;background:#0c101c;color:#fff;font:16px Arial;padding:28px}" +
            ".card{background:#141a2b;border:1px solid #263653;border-radius:16px;padding:22px}" +
            "h1{font-size:25px}p{color:#b9c5d8;line-height:1.5}</style></head><body>" +
            "<div class='card'><h1>RODAXI Events</h1>" +
            "<p>Events will appear here when the RODAXI website publishes its events feed.</p>" +
            "<p>The website does not currently expose an events page or events API, so this tab is ready for that connection.</p>" +
            "</div></body></html>", "text/html", "UTF-8", null);
    }

    private Button makeButton(String label, boolean selected) {
        Button button = new Button(this);
        button.setText(label);
        button.setAllCaps(false);
        button.setTextSize(13);
        button.setTextColor(Color.WHITE);
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(selected ? ACCENT : Color.rgb(37, 48, 70));
        shape.setCornerRadius(dp(12));
        button.setBackground(shape);
        return button;
    }

    private int dp(int value) {
        return (int) (value * getResources().getDisplayMetrics().density + 0.5f);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else openPage("Home", "index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
