# quanttide-course Rust 库

课程研发领域 Rust 语言工具包。

## 安装

在 `Cargo.toml` 中添加：

```toml
[dependencies]
quanttide-course = "0.0.0"
```

## 使用

```rust
use quanttide_course::{DOMAIN, VERSION};

println!("{DOMAIN} v{VERSION}");
```

## 测试

```bash
cargo test
```

## 许可

CC-BY-4.0
