/* ==========================================================================
   Live preview for the admin panel.
   For every content file, the right-hand preview pane shows the real site with
   your unsaved changes applied, scrolled to the section you are editing.
   It loads /?preview=1 in a frame and sends the draft to it (see main.js).
   ========================================================================== */
(function () {
  'use strict';
  var CMS = window.CMS, h = window.h, createClass = window.createClass;
  if (!CMS || !h || !createClass) return;

  // admin file name -> [content file, section id on the page]
  var FILES = {
    profile: ['profile', 'top'], proof: ['proof', 'top'], site: ['site', 'top'],
    about: ['about', 'about'], research: ['research', 'about'], education: ['education', 'about'],
    experience: ['experience', 'impact'], case_studies: ['case-studies', 'cases'],
    designs: ['designs', 'designs'], projects: ['projects', 'projects'],
    competitions: ['competitions', 'competitions'], skills: ['skills', 'skills'],
    extracurricular: ['extracurricular', 'extracurricular'],
    certificates: ['certificates', 'certificates'], photos: ['photos', 'photos'],
    contact: ['contact', 'contact']
  };

  CMS.registerPreviewStyle(
    'html,body{margin:0;height:100%;background:#F3E6D7}' +
    'body>div,body>div>div{height:100%}' +
    'iframe.site-preview{display:block;width:100%;height:100vh;border:0}',
    { raw: true }
  );

  /** Swap paths of files uploaded in this session (not yet published) for in-browser copies. */
  function resolveUploads(value, getAsset) {
    if (typeof value === 'string') {
      if (value.indexOf('/assets/uploads/') !== 0) return value;
      try {
        // while Decap is still loading an upload it returns an empty placeholder: keep the path meanwhile
        var asset = getAsset(value), url = asset ? String(asset) : '';
        return url && url !== 'undefined' ? url : value;
      } catch (e) { return value; }
    }
    if (Array.isArray(value)) return value.map(function (v) { return resolveUploads(v, getAsset); });
    if (value && typeof value === 'object') {
      var copy = {};
      Object.keys(value).forEach(function (key) { copy[key] = resolveUploads(value[key], getAsset); });
      return copy;
    }
    return value;
  }

  Object.keys(FILES).forEach(function (name) {
    var file = FILES[name][0], section = FILES[name][1];

    var SitePreview = createClass({
      send: function () {
        var frame = this.frame;
        if (!frame || !frame.contentWindow) return;
        var draft = this.props.entry.getIn(['data']);
        var data = draft && draft.toJS ? draft.toJS() : {};
        frame.contentWindow.postMessage({
          type: 'portfolio-preview', file: file, section: section,
          data: resolveUploads(data, this.props.getAsset)
        }, window.location.origin);
      },
      componentDidMount: function () {
        var self = this;
        if (this.frame) this.frame.addEventListener('load', function () { self.send(); });
      },
      componentDidUpdate: function () { this.send(); },
      render: function () {
        var self = this;
        return h('iframe', {
          className: 'site-preview',
          title: 'Live preview of the site',
          src: window.location.origin + '/?preview=1',
          ref: function (node) { self.frame = node; }
        });
      }
    });

    CMS.registerPreviewTemplate(name, SitePreview);
  });
})();
