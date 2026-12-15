# npm releases

Tessellate publishes to npmjs.com through [trusted publishing](https://docs.npmjs.com/trusted-publishers/).
The registered identity is GitHub Actions in the tverderesi/tessellate repository,
workflow file publish.yml, environment npm-release. That environment accepts only
main. No long-lived npm token belongs in GitHub.

- **Manual workflow run:** validates, tests, builds, and dry-runs the archive;
  it never publishes.
- **Stable release:** publish a GitHub Release with a tag of the form vX.Y.Z
  pointing to protected main. The tag must exactly match package.json.
  The release event dispatches the trusted workflow on main. It verifies the
  tag points into main, reruns all checks, and publishes that tested tarball.
- **Ordinary pushes, draft releases, and prereleases:** do not publish.
- A failed run must not be worked around with a token or a direct main push.
  Verify registry visibility and version before attempting any rerun.

Keep package.json and package-lock.json in sync for releases. Published npm
versions are immutable; use a new version for a change.

## Versioning

Tessellate follows [Semantic Versioning](https://semver.org/). While the
package is in 0.x, use a minor bump for new APIs or intentional breaking
changes, and a patch for backward-compatible fixes. Document breaking
changes and the migration in release notes. After 1.0, bump major for
incompatible API changes, minor for backward-compatible additions, and
patch for backward-compatible fixes.

Set the version in a pull request with npm version patch or npm version minor
using --no-git-tag-version. Merge only after CI. Tag the merged version with v
followed by the exact manifest version (for example, v0.22.0), then publish the
GitHub Release. The workflow checks stable SemVer and the lockfile, and refuses
to publish when the tag and manifest do not match.
