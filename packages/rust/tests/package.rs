use quanttide_course::{DOMAIN, VERSION};

#[test]
fn version_matches_manifest() {
    assert_eq!(VERSION, "0.0.0");
}

#[test]
fn domain_name() {
    assert_eq!(DOMAIN, "course-development");
}
