# Cache keys must change with the actual files, even for a site-only correction.
require "digest"

Jekyll::Hooks.register :site, :post_read do |site|
  paths = { "css" => "assets/css/main.css", "js" => "assets/js/consent.js" }
  site.data["fingerprints"] = paths.transform_values do |path|
    Digest::SHA256.file(site.in_source_dir(path)).hexdigest[0, 16]
  end
end
