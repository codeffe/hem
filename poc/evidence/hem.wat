(module
  (type $t0 (func (param i32 i64)))
  (type $t1 (func))
  (type $t2 (func (param i32 i32) (result i32)))
  (type $t3 (func (param i32)))
  (type $t4 (func (param i32 i32)))
  (type $t5 (func (result i32)))
  (type $t6 (func (param i64)))
  (type $t7 (func (param i32 i32 i64)))
  (type $t8 (func (param i32 i32 i32 i32 i32 i32 i32 i32 i32) (result i32)))
  (type $t9 (func (param i32 i32 i32 i32 i32 i32 i32 i32 f64) (result i32)))
  (type $t10 (func (param i32 i32 i32 i32 i32 i32) (result i32)))
  (type $t11 (func (param i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) (result i32)))
  (type $t12 (func (param i32 i32 i32 i32 i32 i32 i32 f64) (result i32)))
  (func $__wasm_call_ctors (type $t1))
  (func $f1 (type $t2) (param $p0 i32) (param $p1 i32) (result i32)
    (local $l2 i32) (local $l3 i32) (local $l4 i64) (local $l5 i64) (local $l6 i32) (local $l7 i64) (local $l8 i64) (local $l9 i64) (local $l10 i64) (local $l11 i64) (local $l12 i64) (local $l13 i32) (local $l14 i32) (local $l15 i32) (local $l16 i32)
    i32.const 0
    local.set $l2
    block $B0
      local.get $p1
      i32.const 1073741824
      i32.gt_u
      br_if $B0
      local.get $p1
      i32.popcnt
      i32.const 1
      i32.ne
      br_if $B0
      local.get $p0
      i32.const 1
      local.get $p0
      i32.const 1
      i32.gt_u
      select
      local.tee $p0
      local.get $p1
      i32.const 16
      local.get $p1
      i32.const 16
      i32.gt_u
      select
      local.tee $l3
      i32.add
      local.tee $p1
      local.get $p0
      i32.lt_u
      br_if $B0
      local.get $p1
      i32.const 0
      i32.lt_s
      br_if $B0
      i64.const 0
      local.get $l3
      i64.extend_i32_u
      local.tee $l4
      i64.sub
      local.set $l5
      local.get $p0
      i32.const 15
      i32.add
      i32.const -16
      i32.and
      local.tee $l6
      i64.extend_i32_u
      local.set $l7
      block $B1
        block $B2
          block $B3
            block $B4
              block $B5
                i32.const 0
                i64.load offset=1048840
                local.tee $l8
                i64.const -1
                local.get $l6
                i32.const 16
                i32.add
                local.tee $l3
                i32.const 30
                local.get $l3
                i32.clz
                local.tee $p1
                i32.sub
                i32.shr_u
                i32.const 1
                i32.and
                local.get $p1
                i32.const 1
                i32.shl
                i32.sub
                i32.const 52
                i32.add
                i64.extend_i32_u
                i64.shl
                i64.and
                local.tee $l9
                i64.eqz
                br_if $B5
                local.get $l4
                i64.const 15
                i64.add
                local.set $l10
                loop $L6
                  block $B7
                    local.get $l9
                    i64.ctz
                    i32.wrap_i64
                    i32.const 2
                    i32.shl
                    i32.load offset=1048620
                    local.tee $p1
                    i32.eqz
                    br_if $B7
                    i32.const 0
                    local.set $l2
                    loop $L8
                      block $B9
                        local.get $p1
                        i32.load
                        i32.const -16
                        i32.and
                        local.tee $p0
                        local.get $l3
                        i32.lt_u
                        br_if $B9
                        local.get $l10
                        local.get $p1
                        i64.extend_i32_u
                        local.tee $l11
                        i64.add
                        local.get $l5
                        i64.and
                        local.tee $l12
                        local.get $l7
                        i64.add
                        local.get $p0
                        i64.extend_i32_u
                        local.get $l11
                        i64.add
                        i64.le_u
                        br_if $B4
                      end
                      local.get $l2
                      i32.const 62
                      i32.gt_u
                      br_if $B7
                      local.get $l2
                      i32.const 1
                      i32.add
                      local.set $l2
                      local.get $p1
                      i32.load offset=20
                      local.tee $p1
                      br_if $L8
                    end
                  end
                  local.get $l9
                  i64.const -1
                  i64.add
                  local.get $l9
                  i64.and
                  local.tee $l9
                  i64.eqz
                  i32.eqz
                  br_if $L6
                end
              end
              i32.const 0
              local.set $l2
              i32.const 0
              i32.load offset=1048612
              local.tee $l13
              local.set $p0
              block $B10
                local.get $l13
                br_if $B10
                i32.const 1049408
                i32.const 16
                i32.const 1049408
                i32.const 16
                i32.gt_u
                select
                i64.extend_i32_u
                i64.const 15
                i64.add
                i64.const 8589934576
                i64.and
                local.tee $l11
                i64.const 4294967280
                i64.gt_u
                br_if $B0
                local.get $l11
                i32.wrap_i64
                local.set $p0
              end
              local.get $l4
              i32.const 0
              i32.load offset=1048616
              local.tee $l3
              local.get $p0
              local.get $l3
              select
              local.tee $p1
              i64.extend_i32_u
              i64.add
              i64.const 15
              i64.add
              local.get $l5
              i64.and
              local.tee $l12
              local.get $l7
              i64.add
              local.tee $l11
              local.get $p0
              i64.extend_i32_u
              local.tee $l5
              i64.le_u
              br_if $B2
              i32.const 0
              local.set $l2
              local.get $l11
              i64.const 4294967280
              i64.gt_u
              br_if $B0
              local.get $l11
              i32.wrap_i64
              i32.const -1
              i32.add
              i32.const 16
              i32.shr_u
              local.tee $l14
              memory.size
              local.tee $l15
              i32.ge_u
              br_if $B3
              local.get $l11
              local.set $l5
              br $B2
            end
            local.get $p1
            i32.load offset=16
            local.set $l2
            block $B11
              local.get $p1
              i32.load offset=20
              local.tee $l3
              i32.eqz
              br_if $B11
              local.get $l3
              local.get $l2
              i32.store offset=16
            end
            block $B12
              local.get $l2
              i32.eqz
              br_if $B12
              local.get $l2
              local.get $l3
              i32.store offset=20
              local.get $p0
              local.get $p1
              i32.add
              local.set $p0
              br $B1
            end
            local.get $p0
            i32.const 30
            local.get $p0
            i32.clz
            local.tee $l2
            i32.sub
            i32.shr_u
            i32.const 1
            i32.and
            local.get $l2
            i32.const 1
            i32.shl
            i32.sub
            i32.const 52
            i32.add
            local.tee $l2
            i32.const 2
            i32.shl
            i32.const 1048620
            i32.add
            local.get $l3
            i32.store
            block $B13
              local.get $l3
              br_if $B13
              i32.const 0
              local.get $l8
              i64.const -2
              local.get $l2
              i64.extend_i32_u
              i64.rotl
              i64.and
              i64.store offset=1048840
            end
            local.get $p0
            local.get $p1
            i32.add
            local.set $p0
            br $B1
          end
          local.get $l11
          local.set $l5
          local.get $l14
          local.get $l15
          i32.sub
          i32.const 1
          i32.add
          memory.grow
          i32.const -1
          i32.eq
          br_if $B0
        end
        block $B14
          local.get $l13
          br_if $B14
          i32.const 0
          local.get $p0
          i32.store offset=1048608
        end
        block $B15
          local.get $l3
          i32.eqz
          br_if $B15
          local.get $l3
          i32.load offset=16
          local.set $l2
          block $B16
            local.get $l3
            i32.load offset=20
            local.tee $l13
            i32.eqz
            br_if $B16
            local.get $l13
            local.get $l2
            i32.store offset=16
          end
          block $B17
            local.get $l2
            i32.eqz
            br_if $B17
            local.get $l2
            local.get $l13
            i32.store offset=20
            br $B15
          end
          local.get $p0
          local.get $l3
          i32.sub
          local.tee $l2
          i32.const 30
          local.get $l2
          i32.clz
          local.tee $l2
          i32.sub
          i32.shr_u
          i32.const 1
          i32.and
          local.get $l2
          i32.const 1
          i32.shl
          i32.sub
          i32.const 52
          i32.add
          local.tee $l2
          i32.const 2
          i32.shl
          i32.const 1048620
          i32.add
          local.get $l13
          i32.store
          local.get $l13
          br_if $B15
          i32.const 0
          local.get $l8
          i64.const -2
          local.get $l2
          i64.extend_i32_u
          i64.rotl
          i64.and
          i64.store offset=1048840
        end
        i32.const 0
        local.get $l5
        i32.wrap_i64
        local.tee $p0
        i32.store offset=1048612
        i32.const 0
        i32.const 0
        i32.store offset=1048616
      end
      local.get $l12
      i32.wrap_i64
      local.tee $l2
      i32.const -16
      i32.add
      local.tee $l13
      local.get $p1
      local.get $l13
      local.get $p1
      i32.sub
      local.tee $l14
      i32.const 31
      i32.gt_u
      local.tee $l16
      select
      local.tee $l15
      local.get $l6
      local.get $l2
      i32.add
      local.tee $l3
      local.get $p0
      local.get $p0
      local.get $l3
      i32.sub
      local.tee $l6
      i32.const 31
      i32.gt_u
      select
      local.get $l15
      i32.sub
      i32.const 1
      i32.const 3
      local.get $l16
      select
      i32.or
      i32.store
      block $B18
        block $B19
          local.get $l14
          i32.const 16
          i32.ne
          br_if $B19
          local.get $l15
          i32.const 0
          i32.store offset=12
          local.get $l13
          i32.const 1110589772
          i32.store offset=12
          local.get $l13
          i32.const 4
          i32.store
          br $B18
        end
        local.get $l13
        i32.const 1110589772
        i32.store offset=12
        local.get $l14
        i32.const 32
        i32.lt_u
        br_if $B18
        local.get $p1
        i32.const 0
        i32.store offset=12
        local.get $p1
        local.get $l14
        i32.const 2
        i32.or
        i32.store
        local.get $l2
        i32.const -20
        i32.add
        local.get $l14
        i32.store
        local.get $p1
        local.get $l14
        i32.const 30
        local.get $l14
        i32.clz
        local.tee $l15
        i32.sub
        i32.shr_u
        i32.const 1
        i32.and
        local.get $l15
        i32.const 1
        i32.shl
        i32.sub
        i32.const 52
        i32.add
        local.tee $l15
        i32.const 2
        i32.shl
        local.tee $l16
        i32.load offset=1048620
        local.tee $l14
        i32.store offset=20
        local.get $p1
        i32.const 0
        i32.store offset=16
        local.get $l16
        local.get $p1
        i32.store offset=1048620
        block $B20
          local.get $l14
          i32.eqz
          br_if $B20
          local.get $l14
          local.get $p1
          i32.store offset=16
        end
        i32.const 0
        i32.const 0
        i64.load offset=1048840
        i64.const 1
        local.get $l15
        i64.extend_i32_u
        i64.shl
        i64.or
        i64.store offset=1048840
        block $B21
          local.get $l13
          i32.const 0
          i32.load offset=1048612
          i32.ne
          br_if $B21
          i32.const 0
          local.get $p1
          i32.store offset=1048616
          br $B18
        end
        local.get $l13
        local.get $l13
        i32.load
        i32.const -3
        i32.and
        i32.const 0
        i32.const 2
        local.get $p1
        select
        i32.or
        i32.store
      end
      block $B22
        local.get $l6
        i32.const 32
        i32.lt_u
        br_if $B22
        local.get $l3
        i32.const 0
        i32.store offset=12
        local.get $l3
        local.get $l6
        i32.const 2
        i32.or
        i32.store
        local.get $p0
        i32.const -4
        i32.add
        local.get $l6
        i32.store
        local.get $l3
        local.get $l6
        i32.const 30
        local.get $l6
        i32.clz
        local.tee $p1
        i32.sub
        i32.shr_u
        i32.const 1
        i32.and
        local.get $p1
        i32.const 1
        i32.shl
        i32.sub
        i32.const 52
        i32.add
        local.tee $l13
        i32.const 2
        i32.shl
        local.tee $l6
        i32.load offset=1048620
        local.tee $p1
        i32.store offset=20
        local.get $l3
        i32.const 0
        i32.store offset=16
        local.get $l6
        local.get $l3
        i32.store offset=1048620
        block $B23
          local.get $p1
          i32.eqz
          br_if $B23
          local.get $p1
          local.get $l3
          i32.store offset=16
        end
        i32.const 0
        i32.const 0
        i64.load offset=1048840
        i64.const 1
        local.get $l13
        i64.extend_i32_u
        i64.shl
        i64.or
        i64.store offset=1048840
        block $B24
          local.get $p0
          i32.const 0
          i32.load offset=1048612
          i32.ne
          br_if $B24
          i32.const 0
          local.get $l3
          i32.store offset=1048616
          local.get $l2
          return
        end
        local.get $p0
        local.get $p0
        i32.load
        i32.const -3
        i32.and
        i32.const 0
        i32.const 2
        local.get $l3
        select
        i32.or
        i32.store
        local.get $l2
        return
      end
      block $B25
        local.get $p0
        i32.const 0
        i32.load offset=1048612
        i32.ne
        br_if $B25
        i32.const 0
        i32.const 0
        i32.store offset=1048616
        local.get $l2
        return
      end
      local.get $p0
      local.get $p0
      i32.load
      i32.const 2
      i32.or
      i32.store
    end
    local.get $l2)
  (func $f2 (type $t3) (param $p0 i32)
    (local $l1 i32) (local $l2 i32) (local $l3 i32) (local $l4 i32) (local $l5 i32) (local $l6 i32)
    block $B0
      block $B1
        local.get $p0
        i32.eqz
        br_if $B1
        local.get $p0
        i32.const 32
        i32.lt_u
        br_if $B0
        local.get $p0
        i32.const 15
        i32.and
        br_if $B0
        i32.const 0
        i32.load offset=1048612
        local.tee $l1
        local.get $p0
        i32.le_u
        br_if $B0
        local.get $p0
        i32.const -16
        i32.add
        local.tee $l2
        i32.const 0
        i32.load offset=1048608
        local.tee $l3
        i32.lt_u
        br_if $B0
        local.get $l2
        i32.load offset=12
        i32.const 1110589772
        i32.ne
        br_if $B0
        i32.const 32
        local.set $l4
        local.get $l2
        local.set $l5
        block $B2
          local.get $l2
          i32.load
          local.tee $l6
          i32.const 4
          i32.ne
          br_if $B2
          local.get $l2
          local.get $l3
          i32.le_u
          br_if $B0
          local.get $p0
          i32.const -32
          i32.add
          local.tee $l5
          i32.load
          local.set $l6
          i32.const 48
          local.set $l4
        end
        local.get $l5
        i32.eqz
        br_if $B0
        local.get $l6
        i32.const -16
        i32.and
        local.tee $p0
        local.get $l1
        local.get $l5
        i32.sub
        i32.gt_u
        br_if $B0
        local.get $l6
        i32.const 13
        i32.and
        i32.const 1
        i32.ne
        br_if $B0
        local.get $p0
        local.get $l4
        i32.lt_u
        br_if $B0
        local.get $l2
        i32.const 0
        i32.store offset=12
        local.get $l2
        i32.const 0
        i32.store
        local.get $l5
        i32.const 0
        i32.store
        block $B3
          local.get $l6
          i32.const 2
          i32.and
          br_if $B3
          local.get $l5
          local.get $l5
          i32.const -4
          i32.add
          i32.load
          local.tee $l4
          i32.sub
          local.tee $l5
          i32.load offset=16
          local.set $l2
          block $B4
            local.get $l5
            i32.load offset=20
            local.tee $l6
            i32.eqz
            br_if $B4
            local.get $l6
            local.get $l2
            i32.store offset=16
          end
          block $B5
            block $B6
              local.get $l2
              i32.eqz
              br_if $B6
              local.get $l2
              local.get $l6
              i32.store offset=20
              br $B5
            end
            local.get $l4
            i32.const 30
            local.get $l4
            i32.clz
            local.tee $l2
            i32.sub
            i32.shr_u
            i32.const 1
            i32.and
            local.get $l2
            i32.const 1
            i32.shl
            i32.sub
            i32.const 52
            i32.add
            local.tee $l2
            i32.const 2
            i32.shl
            i32.const 1048620
            i32.add
            local.get $l6
            i32.store
            local.get $l6
            br_if $B5
            i32.const 0
            i32.const 0
            i64.load offset=1048840
            i64.const -2
            local.get $l2
            i64.extend_i32_u
            i64.rotl
            i64.and
            i64.store offset=1048840
          end
          local.get $l4
          local.get $p0
          i32.add
          local.set $p0
        end
        block $B7
          local.get $p0
          local.get $l5
          i32.add
          local.tee $l2
          i32.const 0
          i32.load offset=1048612
          i32.ge_u
          br_if $B7
          local.get $l2
          i32.load
          local.tee $l4
          i32.const 1
          i32.and
          br_if $B7
          local.get $l2
          i32.load offset=16
          local.set $l6
          block $B8
            local.get $l2
            i32.load offset=20
            local.tee $l2
            i32.eqz
            br_if $B8
            local.get $l2
            local.get $l6
            i32.store offset=16
          end
          local.get $l4
          i32.const -16
          i32.and
          local.set $l4
          block $B9
            block $B10
              local.get $l6
              i32.eqz
              br_if $B10
              local.get $l6
              local.get $l2
              i32.store offset=20
              br $B9
            end
            local.get $l4
            i32.const 30
            local.get $l4
            i32.clz
            local.tee $l6
            i32.sub
            i32.shr_u
            i32.const 1
            i32.and
            local.get $l6
            i32.const 1
            i32.shl
            i32.sub
            i32.const 52
            i32.add
            local.tee $l6
            i32.const 2
            i32.shl
            i32.const 1048620
            i32.add
            local.get $l2
            i32.store
            local.get $l2
            br_if $B9
            i32.const 0
            i32.const 0
            i64.load offset=1048840
            i64.const -2
            local.get $l6
            i64.extend_i32_u
            i64.rotl
            i64.and
            i64.store offset=1048840
          end
          local.get $l4
          local.get $p0
          i32.add
          local.tee $p0
          local.get $l5
          i32.add
          local.set $l2
        end
        local.get $l5
        i32.const 0
        i32.store offset=12
        local.get $l5
        local.get $p0
        i32.const 2
        i32.or
        i32.store
        local.get $l2
        i32.const -4
        i32.add
        local.get $p0
        i32.store
        local.get $l5
        local.get $p0
        i32.const 30
        local.get $p0
        i32.clz
        local.tee $l6
        i32.sub
        i32.shr_u
        i32.const 1
        i32.and
        local.get $l6
        i32.const 1
        i32.shl
        i32.sub
        i32.const 52
        i32.add
        local.tee $l6
        i32.const 2
        i32.shl
        i32.const 1048620
        i32.add
        local.tee $l4
        i32.load
        local.tee $p0
        i32.store offset=20
        local.get $l5
        i32.const 0
        i32.store offset=16
        local.get $l4
        local.get $l5
        i32.store
        block $B11
          local.get $p0
          i32.eqz
          br_if $B11
          local.get $p0
          local.get $l5
          i32.store offset=16
        end
        i32.const 0
        i32.const 0
        i64.load offset=1048840
        i64.const 1
        local.get $l6
        i64.extend_i32_u
        i64.shl
        i64.or
        i64.store offset=1048840
        block $B12
          local.get $l2
          i32.const 0
          i32.load offset=1048612
          i32.ne
          br_if $B12
          i32.const 0
          local.get $l5
          i32.store offset=1048616
          return
        end
        local.get $l2
        local.get $l2
        i32.load
        i32.const -3
        i32.and
        i32.const 0
        i32.const 2
        local.get $l5
        select
        i32.or
        i32.store
      end
      return
    end
    call $f3
    unreachable)
  (func $f3 (type $t1)
    call $f7
    unreachable)
  (func $blood_alloc (type $t2) (param $p0 i32) (param $p1 i32) (result i32)
    local.get $p0
    local.get $p1
    call $f1)
  (func $blood_free (type $t4) (param $p0 i32) (param $p1 i32)
    local.get $p0
    call $f2)
  (func $__blood_last_trap_ptr (type $t5) (result i32)
    i32.const 1048848)
  (func $f7 (type $t1)
    (local $l0 i32) (local $l1 i32) (local $l2 i32) (local $l3 i32) (local $l4 i32)
    i32.const 0
    local.set $l0
    i32.const 0
    i32.load offset=1048588
    i32.const 1048588
    i32.add
    local.tee $l1
    i32.load8_u
    local.set $l2
    i32.const 0
    i32.load offset=1048592
    local.set $l3
    block $B0
      block $B1
        local.get $l2
        i32.const 1
        i32.ne
        br_if $B1
        local.get $l1
        i32.load align=1
        i32.const 3293697
        i32.eq
        br_if $B0
      end
      loop $L2
        local.get $l1
        local.get $l0
        i32.add
        local.set $l2
        local.get $l0
        i32.const 1
        i32.add
        local.tee $l4
        local.set $l0
        local.get $l2
        i32.load8_u
        br_if $L2
      end
      i32.const 0
      i32.const 19
      i32.store offset=1048848
      i32.const 0
      local.get $l3
      i32.store offset=1048852
      i32.const 0
      local.get $l1
      i32.store offset=1048856
      i32.const 0
      local.get $l4
      i32.const -1
      i32.add
      i32.store offset=1048860
      unreachable
    end
    i32.const 0
    i32.const 19
    i32.store offset=1048848
    i32.const 0
    local.get $l3
    i32.store offset=1048852
    i32.const 0
    local.get $l1
    i32.load offset=4 align=1
    i32.store offset=1048856
    i32.const 0
    i32.const 0
    i32.store offset=1048860
    unreachable)
  (func $f8 (type $t4) (param $p0 i32) (param $p1 i32)
    i32.const 0
    i32.const 1
    i32.store offset=1048848
    i32.const 0
    local.get $p1
    i32.store offset=1048852
    i32.const 0
    local.get $p0
    i32.store offset=1048856
    i32.const 0
    i32.const 0
    i32.store offset=1048860
    unreachable)
  (func $f9 (type $t4) (param $p0 i32) (param $p1 i32)
    i32.const 0
    i32.const 4
    i32.store offset=1048848
    i32.const 0
    local.get $p1
    i32.store offset=1048852
    i32.const 0
    local.get $p0
    i32.store offset=1048856
    i32.const 0
    i32.const 0
    i32.store offset=1048860
    unreachable)
  (func $f10 (type $t4) (param $p0 i32) (param $p1 i32)
    i32.const 0
    i32.const 9
    i32.store offset=1048848
    i32.const 0
    local.get $p1
    i32.store offset=1048852
    i32.const 0
    local.get $p0
    i32.store offset=1048856
    i32.const 0
    i32.const 0
    i32.store offset=1048860
    unreachable)
  (func $f11 (type $t6) (param $p0 i64)
    (local $l1 i32)
    block $B0
      loop $L1
        i32.const 0
        i32.load offset=1049392
        local.tee $l1
        i32.eqz
        br_if $B0
        local.get $l1
        i64.load offset=8
        local.get $p0
        i64.lt_u
        br_if $B0
        i32.const 0
        local.get $l1
        i32.load
        i32.store offset=1049392
        local.get $l1
        i32.load offset=16
        local.get $l1
        i64.load offset=24
        local.get $l1
        i32.load offset=32
        call_indirect $T0 (type $t0)
        br $L1
      end
    end
    i32.const 0
    local.get $p0
    i64.store offset=1048872)
  (func $f12 (type $t1)
    (local $l0 i32)
    block $B0
      i32.const 0
      i32.load offset=1048864
      local.tee $l0
      i32.eqz
      br_if $B0
      i32.const 0
      i64.const 0
      i64.store offset=1048872
      i32.const 0
      i32.const 0
      i32.store offset=1048864
      local.get $l0
      call $f2
    end)
  (func $f13 (type $t7) (param $p0 i32) (param $p1 i32) (param $p2 i64)
    local.get $p0
    i32.const 0
    i32.load offset=1049400
    i32.store
    local.get $p0
    local.get $p1
    i32.store offset=32
    local.get $p0
    local.get $p2
    i64.store offset=24
    i32.const 0
    local.get $p0
    i32.store offset=1049400)
  (func $f14 (type $t3) (param $p0 i32)
    i32.const 0
    local.get $p0
    i32.load
    i32.store offset=1049400)
  (func $hem_broadcast (type $t8) (param $p0 i32) (param $p1 i32) (param $p2 i32) (param $p3 i32) (param $p4 i32) (param $p5 i32) (param $p6 i32) (param $p7 i32) (param $p8 i32) (result i32)
    (local $l9 i32) (local $l10 i32) (local $l11 i64) (local $l12 i64) (local $l13 i64) (local $l14 i64) (local $l15 i64) (local $l16 i32) (local $l17 i32) (local $l18 i32) (local $l19 f64) (local $l20 v128) (local $l21 i64) (local $l22 i64) (local $l23 v128) (local $l24 v128) (local $l25 v128) (local $l26 v128)
    global.get $g0
    i32.const 112
    i32.sub
    local.tee $l9
    global.set $g0
    local.get $l9
    i32.const 16
    i32.add
    i32.const 0
    i32.load offset=1048864
    local.tee $l10
    i32.eqz
    i32.const 0
    i64.load offset=1048872
    local.tee $l11
    call $f13
    local.get $l9
    i32.const 0
    i64.load offset=1049168
    local.tee $l12
    i64.store offset=8
    block $B0
      local.get $l12
      i64.eqz
      br_if $B0
      i32.const 0
      i64.const 0
      i64.store offset=1049168
    end
    block $B1
      block $B2
        block $B3
          block $B4
            block $B5
              block $B6
                block $B7
                  block $B8
                    block $B9
                      block $B10
                        block $B11
                          block $B12
                            block $B13
                              block $B14
                                block $B15
                                  block $B16
                                    block $B17
                                      block $B18
                                        local.get $p1
                                        i32.const 268435455
                                        i32.gt_u
                                        br_if $B18
                                        local.get $p1
                                        i64.extend_i32_u
                                        i64.const 3
                                        i64.shl
                                        local.tee $l12
                                        local.get $p0
                                        i64.extend_i32_u
                                        i64.add
                                        i64.const 4294967296
                                        i64.ge_u
                                        br_if $B18
                                        block $B19
                                          local.get $p0
                                          br_if $B19
                                          local.get $p1
                                          br_if $B17
                                        end
                                        local.get $p3
                                        i32.const 536870911
                                        i32.gt_u
                                        br_if $B16
                                        local.get $p3
                                        i64.extend_i32_u
                                        local.tee $l13
                                        i64.const 2
                                        i64.shl
                                        local.tee $l14
                                        local.get $p2
                                        i64.extend_i32_u
                                        i64.add
                                        i64.const 4294967296
                                        i64.ge_u
                                        br_if $B16
                                        block $B20
                                          local.get $p2
                                          br_if $B20
                                          local.get $p3
                                          br_if $B15
                                        end
                                        local.get $p5
                                        i32.const 536870911
                                        i32.gt_u
                                        br_if $B14
                                        local.get $p5
                                        i64.extend_i32_u
                                        i64.const 2
                                        i64.shl
                                        local.tee $l15
                                        local.get $p4
                                        i64.extend_i32_u
                                        i64.add
                                        i64.const 4294967296
                                        i64.ge_u
                                        br_if $B14
                                        block $B21
                                          local.get $p4
                                          br_if $B21
                                          local.get $p5
                                          br_if $B13
                                        end
                                        local.get $p2
                                        local.get $l14
                                        i32.wrap_i64
                                        i32.add
                                        local.set $l16
                                        local.get $p0
                                        local.get $l12
                                        i32.wrap_i64
                                        i32.add
                                        local.set $l17
                                        block $B22
                                          local.get $p1
                                          i32.eqz
                                          br_if $B22
                                          local.get $p3
                                          i32.eqz
                                          br_if $B22
                                          local.get $p2
                                          local.get $l17
                                          i32.ge_u
                                          br_if $B22
                                          local.get $p0
                                          local.get $l16
                                          i32.lt_u
                                          br_if $B12
                                        end
                                        local.get $p4
                                        local.get $l15
                                        i32.wrap_i64
                                        i32.add
                                        local.set $l18
                                        block $B23
                                          local.get $p1
                                          i32.eqz
                                          br_if $B23
                                          local.get $p5
                                          i32.eqz
                                          br_if $B23
                                          local.get $p4
                                          local.get $l17
                                          i32.ge_u
                                          br_if $B23
                                          local.get $p0
                                          local.get $l18
                                          i32.lt_u
                                          br_if $B11
                                        end
                                        block $B24
                                          local.get $p3
                                          i32.eqz
                                          br_if $B24
                                          local.get $p5
                                          i32.eqz
                                          br_if $B24
                                          local.get $p4
                                          local.get $l16
                                          i32.ge_u
                                          br_if $B24
                                          local.get $p2
                                          local.get $l18
                                          i32.lt_u
                                          br_if $B10
                                        end
                                        local.get $p8
                                        i32.eqz
                                        br_if $B4
                                        local.get $p1
                                        local.get $p6
                                        i32.le_u
                                        br_if $B9
                                        i32.const 0
                                        local.set $l17
                                        local.get $p7
                                        i32.const 3
                                        i32.shl
                                        local.set $l18
                                        local.get $p0
                                        local.get $p6
                                        i32.const 3
                                        i32.shl
                                        i32.add
                                        f64.load
                                        local.set $l19
                                        block $B25
                                          local.get $p8
                                          i32.const -1
                                          i32.add
                                          local.tee $l16
                                          i32.const 0
                                          local.get $p1
                                          local.get $p7
                                          i32.sub
                                          local.tee $p6
                                          local.get $p6
                                          local.get $p1
                                          i32.gt_u
                                          select
                                          local.tee $p6
                                          local.get $l16
                                          local.get $p6
                                          i32.lt_u
                                          select
                                          local.tee $l16
                                          i32.const 2
                                          i32.lt_u
                                          br_if $B25
                                          local.get $p0
                                          local.get $l18
                                          i32.add
                                          local.set $p1
                                          local.get $l19
                                          f64x2.splat
                                          local.set $l20
                                          local.get $l16
                                          i32.const 268435454
                                          i32.and
                                          local.tee $l17
                                          local.set $l16
                                          loop $L26
                                            local.get $p1
                                            local.get $l20
                                            v128.store align=8
                                            local.get $p1
                                            i32.const 16
                                            i32.add
                                            local.set $p1
                                            local.get $l16
                                            i32.const -2
                                            i32.add
                                            local.tee $l16
                                            br_if $L26
                                          end
                                        end
                                        local.get $p0
                                        local.get $l17
                                        i32.const 3
                                        i32.shl
                                        local.get $l18
                                        i32.add
                                        i32.add
                                        local.set $p1
                                        loop $L27
                                          local.get $p6
                                          local.get $l17
                                          i32.eq
                                          br_if $B8
                                          local.get $p1
                                          local.get $l19
                                          f64.store
                                          local.get $p1
                                          i32.const 8
                                          i32.add
                                          local.set $p1
                                          local.get $p8
                                          local.get $l17
                                          i32.const 1
                                          i32.add
                                          local.tee $l17
                                          i32.ne
                                          br_if $L27
                                        end
                                        local.get $p7
                                        local.get $p8
                                        i32.add
                                        local.tee $l17
                                        local.get $p7
                                        i32.lt_u
                                        br_if $B7
                                        local.get $p7
                                        i32.const 5
                                        i32.shr_u
                                        local.tee $p6
                                        local.get $l17
                                        i32.const -1
                                        i32.add
                                        local.tee $p1
                                        i32.const 5
                                        i32.shr_u
                                        local.tee $l16
                                        i32.gt_u
                                        br_if $B5
                                        i32.const -1
                                        local.get $p7
                                        i32.shl
                                        local.set $p0
                                        local.get $p6
                                        i64.extend_i32_u
                                        local.set $l12
                                        block $B28
                                          local.get $l17
                                          i32.const 31
                                          i32.and
                                          i32.eqz
                                          br_if $B28
                                          local.get $p3
                                          local.get $p6
                                          i32.le_u
                                          br_if $B1
                                          local.get $p2
                                          local.get $p6
                                          i32.const 2
                                          i32.shl
                                          i32.add
                                          local.tee $p1
                                          local.get $p1
                                          i32.load
                                          i32.const -1
                                          local.get $l17
                                          i32.shl
                                          i32.const -1
                                          i32.xor
                                          local.tee $p1
                                          i32.const -1
                                          local.get $p6
                                          local.get $l16
                                          i32.eq
                                          select
                                          local.get $p0
                                          i32.and
                                          i32.or
                                          i32.store
                                          local.get $l12
                                          i64.const 1
                                          i64.add
                                          local.tee $l15
                                          local.get $l16
                                          i32.const 1
                                          i32.add
                                          i64.extend_i32_u
                                          i64.eq
                                          br_if $B5
                                          local.get $l12
                                          i64.const -1
                                          i64.xor
                                          local.tee $l21
                                          local.get $l16
                                          i64.extend_i32_u
                                          local.tee $l14
                                          i64.add
                                          local.tee $l22
                                          local.get $l13
                                          local.get $l12
                                          local.get $l13
                                          local.get $l12
                                          i64.gt_u
                                          select
                                          local.tee $l13
                                          local.get $l21
                                          i64.add
                                          local.tee $l12
                                          local.get $l22
                                          local.get $l12
                                          i64.lt_u
                                          select
                                          local.tee $l12
                                          i64.const 1
                                          i64.add
                                          local.tee $l21
                                          i64.const 4
                                          i64.le_u
                                          br_if $B6
                                          local.get $l12
                                          i64.const -1
                                          i64.xor
                                          i64.const 4
                                          local.get $l21
                                          i64.const 3
                                          i64.and
                                          local.tee $l12
                                          local.get $l12
                                          i64.eqz
                                          select
                                          local.tee $l22
                                          i64.add
                                          local.set $l12
                                          local.get $l15
                                          local.get $l21
                                          local.get $l22
                                          i64.sub
                                          i64.add
                                          local.set $l21
                                          local.get $l15
                                          i64x2.splat
                                          local.tee $l23
                                          v128.const i32x4 0x00000002 0x00000000 0x00000003 0x00000000
                                          i64x2.add
                                          local.set $l20
                                          local.get $l23
                                          v128.const i32x4 0x00000000 0x00000000 0x00000001 0x00000000
                                          i64x2.add
                                          local.set $l23
                                          local.get $p6
                                          i32.const 2
                                          i32.shl
                                          local.get $p2
                                          i32.add
                                          i32.const 4
                                          i32.add
                                          local.set $l17
                                          local.get $l14
                                          i64x2.splat
                                          local.set $l24
                                          local.get $p1
                                          i32x4.splat
                                          local.set $l25
                                          loop $L29
                                            local.get $l17
                                            local.get $l17
                                            v128.load align=4
                                            local.get $l25
                                            v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                            local.get $l23
                                            local.get $l24
                                            i64x2.eq
                                            local.get $l20
                                            local.get $l24
                                            i64x2.eq
                                            i8x16.shuffle 0 1 2 3 8 9 10 11 16 17 18 19 24 25 26 27
                                            v128.bitselect
                                            v128.or
                                            v128.store align=4
                                            local.get $l23
                                            v128.const i32x4 0x00000004 0x00000000 0x00000004 0x00000000
                                            local.tee $l26
                                            i64x2.add
                                            local.set $l23
                                            local.get $l17
                                            i32.const 16
                                            i32.add
                                            local.set $l17
                                            local.get $l20
                                            local.get $l26
                                            i64x2.add
                                            local.set $l20
                                            local.get $l12
                                            i64.const 4
                                            i64.add
                                            local.tee $l12
                                            i64.eqz
                                            i32.eqz
                                            br_if $L29
                                          end
                                          local.get $l21
                                          local.set $l15
                                          br $B6
                                        end
                                        local.get $p3
                                        local.get $p6
                                        i32.le_u
                                        br_if $B1
                                        local.get $p2
                                        local.get $p6
                                        i32.const 2
                                        i32.shl
                                        i32.add
                                        local.tee $l17
                                        local.get $l17
                                        i32.load
                                        local.get $p0
                                        i32.or
                                        i32.store
                                        local.get $l12
                                        i64.const 1
                                        i64.add
                                        local.tee $l14
                                        local.get $l16
                                        i32.const 1
                                        i32.add
                                        i64.extend_i32_u
                                        i64.eq
                                        br_if $B5
                                        block $B30
                                          local.get $l12
                                          i64.const -1
                                          i64.xor
                                          local.tee $l15
                                          local.get $p1
                                          i32.const 5
                                          i32.shr_u
                                          i64.extend_i32_u
                                          i64.add
                                          local.tee $l21
                                          local.get $l13
                                          local.get $l12
                                          local.get $l13
                                          local.get $l12
                                          i64.gt_u
                                          select
                                          local.tee $l13
                                          local.get $l15
                                          i64.add
                                          local.tee $l12
                                          local.get $l21
                                          local.get $l12
                                          i64.lt_u
                                          select
                                          local.tee $l12
                                          i64.const 1
                                          i64.add
                                          local.tee $l15
                                          i64.const 5
                                          i64.lt_u
                                          br_if $B30
                                          local.get $l12
                                          i64.const -1
                                          i64.xor
                                          i64.const 4
                                          local.get $l15
                                          i64.const 3
                                          i64.and
                                          local.tee $l12
                                          local.get $l12
                                          i64.eqz
                                          select
                                          local.tee $l21
                                          i64.add
                                          local.set $l12
                                          local.get $l14
                                          local.get $l15
                                          local.get $l21
                                          i64.sub
                                          i64.add
                                          local.set $l14
                                          local.get $p6
                                          i32.const 2
                                          i32.shl
                                          local.get $p2
                                          i32.add
                                          i32.const 4
                                          i32.add
                                          local.set $l17
                                          loop $L31
                                            local.get $l17
                                            v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                            v128.store align=4
                                            local.get $l17
                                            i32.const 16
                                            i32.add
                                            local.set $l17
                                            local.get $l12
                                            i64.const 4
                                            i64.add
                                            local.tee $l12
                                            i64.const 0
                                            i64.ne
                                            br_if $L31
                                          end
                                        end
                                        local.get $l13
                                        local.get $l14
                                        i64.sub
                                        local.set $l12
                                        local.get $p2
                                        local.get $l14
                                        i32.wrap_i64
                                        i32.const 2
                                        i32.shl
                                        i32.add
                                        local.set $l17
                                        local.get $p1
                                        i64.extend_i32_u
                                        i64.const 5
                                        i64.shr_u
                                        local.get $l14
                                        i64.sub
                                        i64.const 1
                                        i64.add
                                        local.set $l14
                                        loop $L32
                                          local.get $l12
                                          i64.eqz
                                          br_if $B1
                                          local.get $l17
                                          i32.const -1
                                          i32.store
                                          local.get $l12
                                          i64.const -1
                                          i64.add
                                          local.set $l12
                                          local.get $l17
                                          i32.const 4
                                          i32.add
                                          local.set $l17
                                          local.get $l14
                                          i64.const -1
                                          i64.add
                                          local.tee $l14
                                          i64.eqz
                                          i32.eqz
                                          br_if $L32
                                          br $B5
                                        end
                                      end
                                      i32.const 922337998
                                      i32.const -1
                                      call $f10
                                      unreachable
                                    end
                                    i32.const 922337998
                                    i32.const -1
                                    call $f10
                                    unreachable
                                  end
                                  i32.const 922337998
                                  i32.const -1
                                  call $f10
                                  unreachable
                                end
                                i32.const 922337998
                                i32.const -1
                                call $f10
                                unreachable
                              end
                              i32.const 922337998
                              i32.const -1
                              call $f10
                              unreachable
                            end
                            i32.const 922337998
                            i32.const -1
                            call $f10
                            unreachable
                          end
                          i32.const 922337998
                          i32.const -1
                          call $f10
                          unreachable
                        end
                        i32.const 922337998
                        i32.const -1
                        call $f10
                        unreachable
                      end
                      i32.const 922337998
                      i32.const -1
                      call $f10
                      unreachable
                    end
                    i32.const 922337998
                    i32.const 9
                    call $f9
                    unreachable
                  end
                  i32.const 922337998
                  i32.const 17
                  call $f9
                  unreachable
                end
                i32.const 922337998
                i32.const 32
                call $f8
                unreachable
              end
              local.get $l13
              local.get $l15
              i64.sub
              local.set $l12
              local.get $l15
              local.get $l14
              i64.sub
              local.set $l14
              local.get $p2
              local.get $l15
              i32.wrap_i64
              i32.const 2
              i32.shl
              i32.add
              local.set $l17
              loop $L33
                local.get $l12
                i64.const 0
                i64.eq
                br_if $B1
                local.get $l17
                local.get $l17
                i32.load
                local.get $p1
                i32.const -1
                local.get $l14
                i64.eqz
                select
                i32.or
                i32.store
                local.get $l12
                i64.const -1
                i64.add
                local.set $l12
                local.get $l17
                i32.const 4
                i32.add
                local.set $l17
                local.get $l14
                i64.const 1
                i64.add
                local.tee $l14
                i64.const 1
                i64.ne
                br_if $L33
              end
            end
            local.get $p5
            i32.eqz
            br_if $B3
            block $B34
              local.get $p6
              local.get $p4
              i32.load
              i32.ge_u
              br_if $B34
              local.get $p4
              local.get $p6
              i32.store
            end
            local.get $p5
            i32.const 1
            i32.eq
            br_if $B2
            local.get $l16
            local.get $p4
            i32.const 4
            i32.add
            local.tee $l17
            i32.load
            i32.lt_u
            br_if $B4
            local.get $l17
            local.get $l16
            i32.const 1
            i32.add
            i32.store
          end
          block $B35
            i32.const 0
            i32.load offset=1048864
            i32.eqz
            br_if $B35
            block $B36
              block $B37
                i32.const 0
                i32.load offset=1049392
                br_if $B37
                i32.const 0
                local.get $l11
                i64.store offset=1048872
                br $B36
              end
              local.get $l11
              call $f11
            end
            local.get $l10
            br_if $B35
            call $f12
          end
          local.get $l9
          i32.const 16
          i32.add
          call $f14
          block $B38
            i32.const 0
            i64.load offset=1049168
            local.get $l9
            i64.load offset=8
            local.tee $l12
            i64.eq
            br_if $B38
            i32.const 0
            local.get $l12
            i64.store offset=1049168
          end
          local.get $l9
          i32.const 112
          i32.add
          global.set $g0
          local.get $p8
          return
        end
        i32.const 922337998
        i32.const 95
        call $f9
        unreachable
      end
      i32.const 922337998
      i32.const 112
      call $f9
      unreachable
    end
    i32.const 922337998
    i32.const 87
    call $f9
    unreachable)
  (func $hem_bump (type $t9) (param $p0 i32) (param $p1 i32) (param $p2 i32) (param $p3 i32) (param $p4 i32) (param $p5 i32) (param $p6 i32) (param $p7 i32) (param $p8 f64) (result i32)
    (local $l9 i32) (local $l10 i32) (local $l11 i64) (local $l12 i64) (local $l13 i64) (local $l14 i64) (local $l15 i64) (local $l16 i32) (local $l17 i32) (local $l18 i32) (local $l19 i32) (local $l20 v128) (local $l21 i64) (local $l22 i64) (local $l23 v128) (local $l24 v128) (local $l25 v128) (local $l26 v128)
    global.get $g0
    i32.const 112
    i32.sub
    local.tee $l9
    global.set $g0
    local.get $l9
    i32.const 16
    i32.add
    i32.const 0
    i32.load offset=1048864
    local.tee $l10
    i32.eqz
    i32.const 0
    i64.load offset=1048872
    local.tee $l11
    call $f13
    local.get $l9
    i32.const 0
    i64.load offset=1049168
    local.tee $l12
    i64.store offset=8
    block $B0
      local.get $l12
      i64.eqz
      br_if $B0
      i32.const 0
      i64.const 0
      i64.store offset=1049168
    end
    block $B1
      block $B2
        block $B3
          block $B4
            block $B5
              block $B6
                block $B7
                  block $B8
                    block $B9
                      block $B10
                        block $B11
                          block $B12
                            block $B13
                              block $B14
                                block $B15
                                  block $B16
                                    block $B17
                                      local.get $p1
                                      i32.const 268435455
                                      i32.gt_u
                                      br_if $B17
                                      local.get $p1
                                      i64.extend_i32_u
                                      i64.const 3
                                      i64.shl
                                      local.tee $l12
                                      local.get $p0
                                      i64.extend_i32_u
                                      i64.add
                                      i64.const 4294967296
                                      i64.ge_u
                                      br_if $B17
                                      block $B18
                                        local.get $p0
                                        br_if $B18
                                        local.get $p1
                                        br_if $B16
                                      end
                                      local.get $p3
                                      i32.const 536870911
                                      i32.gt_u
                                      br_if $B15
                                      local.get $p3
                                      i64.extend_i32_u
                                      local.tee $l13
                                      i64.const 2
                                      i64.shl
                                      local.tee $l14
                                      local.get $p2
                                      i64.extend_i32_u
                                      i64.add
                                      i64.const 4294967296
                                      i64.ge_u
                                      br_if $B15
                                      block $B19
                                        local.get $p2
                                        br_if $B19
                                        local.get $p3
                                        br_if $B14
                                      end
                                      local.get $p5
                                      i32.const 536870911
                                      i32.gt_u
                                      br_if $B13
                                      local.get $p5
                                      i64.extend_i32_u
                                      i64.const 2
                                      i64.shl
                                      local.tee $l15
                                      local.get $p4
                                      i64.extend_i32_u
                                      i64.add
                                      i64.const 4294967296
                                      i64.ge_u
                                      br_if $B13
                                      block $B20
                                        local.get $p4
                                        br_if $B20
                                        local.get $p5
                                        br_if $B12
                                      end
                                      local.get $p2
                                      local.get $l14
                                      i32.wrap_i64
                                      i32.add
                                      local.set $l16
                                      local.get $p0
                                      local.get $l12
                                      i32.wrap_i64
                                      i32.add
                                      local.set $l17
                                      block $B21
                                        local.get $p1
                                        i32.eqz
                                        br_if $B21
                                        local.get $p3
                                        i32.eqz
                                        br_if $B21
                                        local.get $p2
                                        local.get $l17
                                        i32.ge_u
                                        br_if $B21
                                        local.get $p0
                                        local.get $l16
                                        i32.lt_u
                                        br_if $B11
                                      end
                                      local.get $p4
                                      local.get $l15
                                      i32.wrap_i64
                                      i32.add
                                      local.set $l18
                                      block $B22
                                        local.get $p1
                                        i32.eqz
                                        br_if $B22
                                        local.get $p5
                                        i32.eqz
                                        br_if $B22
                                        local.get $p4
                                        local.get $l17
                                        i32.ge_u
                                        br_if $B22
                                        local.get $p0
                                        local.get $l18
                                        i32.lt_u
                                        br_if $B10
                                      end
                                      block $B23
                                        local.get $p3
                                        i32.eqz
                                        br_if $B23
                                        local.get $p5
                                        i32.eqz
                                        br_if $B23
                                        local.get $p4
                                        local.get $l16
                                        i32.ge_u
                                        br_if $B23
                                        local.get $p2
                                        local.get $l18
                                        i32.lt_u
                                        br_if $B9
                                      end
                                      local.get $p7
                                      i32.eqz
                                      br_if $B4
                                      i32.const 0
                                      local.set $l17
                                      local.get $p6
                                      i32.const 3
                                      i32.shl
                                      local.set $l19
                                      block $B24
                                        local.get $p7
                                        i32.const -1
                                        i32.add
                                        local.tee $l18
                                        i32.const 0
                                        local.get $p1
                                        local.get $p6
                                        i32.sub
                                        local.tee $l16
                                        local.get $l16
                                        local.get $p1
                                        i32.gt_u
                                        select
                                        local.tee $l16
                                        local.get $l18
                                        local.get $l16
                                        i32.lt_u
                                        select
                                        local.tee $l18
                                        i32.const 2
                                        i32.lt_u
                                        br_if $B24
                                        local.get $p0
                                        local.get $l19
                                        i32.add
                                        local.set $p1
                                        local.get $p8
                                        f64x2.splat
                                        local.set $l20
                                        local.get $l18
                                        i32.const 268435454
                                        i32.and
                                        local.tee $l17
                                        local.set $l18
                                        loop $L25
                                          local.get $p1
                                          local.get $l20
                                          local.get $p1
                                          v128.load align=8
                                          f64x2.add
                                          v128.store align=8
                                          local.get $p1
                                          i32.const 16
                                          i32.add
                                          local.set $p1
                                          local.get $l18
                                          i32.const -2
                                          i32.add
                                          local.tee $l18
                                          br_if $L25
                                        end
                                      end
                                      local.get $p0
                                      local.get $l17
                                      i32.const 3
                                      i32.shl
                                      local.get $l19
                                      i32.add
                                      i32.add
                                      local.set $p1
                                      loop $L26
                                        local.get $l16
                                        local.get $l17
                                        i32.eq
                                        br_if $B8
                                        local.get $p1
                                        local.get $p8
                                        local.get $p1
                                        f64.load
                                        f64.add
                                        f64.store
                                        local.get $p1
                                        i32.const 8
                                        i32.add
                                        local.set $p1
                                        local.get $p7
                                        local.get $l17
                                        i32.const 1
                                        i32.add
                                        local.tee $l17
                                        i32.ne
                                        br_if $L26
                                      end
                                      local.get $p6
                                      local.get $p7
                                      i32.add
                                      local.tee $p1
                                      local.get $p6
                                      i32.lt_u
                                      br_if $B7
                                      local.get $p6
                                      i32.const 5
                                      i32.shr_u
                                      local.tee $l16
                                      local.get $p1
                                      i32.const -1
                                      i32.add
                                      local.tee $l17
                                      i32.const 5
                                      i32.shr_u
                                      local.tee $l18
                                      i32.gt_u
                                      br_if $B5
                                      i32.const -1
                                      local.get $p6
                                      i32.shl
                                      local.set $p0
                                      local.get $l16
                                      i64.extend_i32_u
                                      local.set $l12
                                      block $B27
                                        local.get $p1
                                        i32.const 31
                                        i32.and
                                        i32.eqz
                                        br_if $B27
                                        local.get $p3
                                        local.get $l16
                                        i32.le_u
                                        br_if $B1
                                        local.get $p2
                                        local.get $l16
                                        i32.const 2
                                        i32.shl
                                        i32.add
                                        local.tee $l17
                                        local.get $l17
                                        i32.load
                                        i32.const -1
                                        local.get $p1
                                        i32.shl
                                        i32.const -1
                                        i32.xor
                                        local.tee $l17
                                        i32.const -1
                                        local.get $l16
                                        local.get $l18
                                        i32.eq
                                        select
                                        local.get $p0
                                        i32.and
                                        i32.or
                                        i32.store
                                        local.get $l12
                                        i64.const 1
                                        i64.add
                                        local.tee $l15
                                        local.get $l18
                                        i32.const 1
                                        i32.add
                                        i64.extend_i32_u
                                        i64.eq
                                        br_if $B5
                                        local.get $l12
                                        i64.const -1
                                        i64.xor
                                        local.tee $l21
                                        local.get $l18
                                        i64.extend_i32_u
                                        local.tee $l14
                                        i64.add
                                        local.tee $l22
                                        local.get $l13
                                        local.get $l12
                                        local.get $l13
                                        local.get $l12
                                        i64.gt_u
                                        select
                                        local.tee $l13
                                        local.get $l21
                                        i64.add
                                        local.tee $l12
                                        local.get $l22
                                        local.get $l12
                                        i64.lt_u
                                        select
                                        local.tee $l12
                                        i64.const 1
                                        i64.add
                                        local.tee $l21
                                        i64.const 4
                                        i64.le_u
                                        br_if $B6
                                        local.get $l12
                                        i64.const -1
                                        i64.xor
                                        i64.const 4
                                        local.get $l21
                                        i64.const 3
                                        i64.and
                                        local.tee $l12
                                        local.get $l12
                                        i64.eqz
                                        select
                                        local.tee $l22
                                        i64.add
                                        local.set $l12
                                        local.get $l15
                                        local.get $l21
                                        local.get $l22
                                        i64.sub
                                        i64.add
                                        local.set $l21
                                        local.get $l15
                                        i64x2.splat
                                        local.tee $l23
                                        v128.const i32x4 0x00000002 0x00000000 0x00000003 0x00000000
                                        i64x2.add
                                        local.set $l20
                                        local.get $l23
                                        v128.const i32x4 0x00000000 0x00000000 0x00000001 0x00000000
                                        i64x2.add
                                        local.set $l23
                                        local.get $l16
                                        i32.const 2
                                        i32.shl
                                        local.get $p2
                                        i32.add
                                        i32.const 4
                                        i32.add
                                        local.set $p1
                                        local.get $l14
                                        i64x2.splat
                                        local.set $l24
                                        local.get $l17
                                        i32x4.splat
                                        local.set $l25
                                        loop $L28
                                          local.get $p1
                                          local.get $p1
                                          v128.load align=4
                                          local.get $l25
                                          v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                          local.get $l23
                                          local.get $l24
                                          i64x2.eq
                                          local.get $l20
                                          local.get $l24
                                          i64x2.eq
                                          i8x16.shuffle 0 1 2 3 8 9 10 11 16 17 18 19 24 25 26 27
                                          v128.bitselect
                                          v128.or
                                          v128.store align=4
                                          local.get $l23
                                          v128.const i32x4 0x00000004 0x00000000 0x00000004 0x00000000
                                          local.tee $l26
                                          i64x2.add
                                          local.set $l23
                                          local.get $p1
                                          i32.const 16
                                          i32.add
                                          local.set $p1
                                          local.get $l20
                                          local.get $l26
                                          i64x2.add
                                          local.set $l20
                                          local.get $l12
                                          i64.const 4
                                          i64.add
                                          local.tee $l12
                                          i64.eqz
                                          i32.eqz
                                          br_if $L28
                                        end
                                        local.get $l21
                                        local.set $l15
                                        br $B6
                                      end
                                      local.get $p3
                                      local.get $l16
                                      i32.le_u
                                      br_if $B1
                                      local.get $p2
                                      local.get $l16
                                      i32.const 2
                                      i32.shl
                                      i32.add
                                      local.tee $p1
                                      local.get $p1
                                      i32.load
                                      local.get $p0
                                      i32.or
                                      i32.store
                                      local.get $l12
                                      i64.const 1
                                      i64.add
                                      local.tee $l14
                                      local.get $l18
                                      i32.const 1
                                      i32.add
                                      i64.extend_i32_u
                                      i64.eq
                                      br_if $B5
                                      block $B29
                                        local.get $l12
                                        i64.const -1
                                        i64.xor
                                        local.tee $l15
                                        local.get $l17
                                        i32.const 5
                                        i32.shr_u
                                        i64.extend_i32_u
                                        i64.add
                                        local.tee $l21
                                        local.get $l13
                                        local.get $l12
                                        local.get $l13
                                        local.get $l12
                                        i64.gt_u
                                        select
                                        local.tee $l13
                                        local.get $l15
                                        i64.add
                                        local.tee $l12
                                        local.get $l21
                                        local.get $l12
                                        i64.lt_u
                                        select
                                        local.tee $l12
                                        i64.const 1
                                        i64.add
                                        local.tee $l15
                                        i64.const 5
                                        i64.lt_u
                                        br_if $B29
                                        local.get $l12
                                        i64.const -1
                                        i64.xor
                                        i64.const 4
                                        local.get $l15
                                        i64.const 3
                                        i64.and
                                        local.tee $l12
                                        local.get $l12
                                        i64.eqz
                                        select
                                        local.tee $l21
                                        i64.add
                                        local.set $l12
                                        local.get $l14
                                        local.get $l15
                                        local.get $l21
                                        i64.sub
                                        i64.add
                                        local.set $l14
                                        local.get $l16
                                        i32.const 2
                                        i32.shl
                                        local.get $p2
                                        i32.add
                                        i32.const 4
                                        i32.add
                                        local.set $p1
                                        loop $L30
                                          local.get $p1
                                          v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                          v128.store align=4
                                          local.get $p1
                                          i32.const 16
                                          i32.add
                                          local.set $p1
                                          local.get $l12
                                          i64.const 4
                                          i64.add
                                          local.tee $l12
                                          i64.const 0
                                          i64.ne
                                          br_if $L30
                                        end
                                      end
                                      local.get $l13
                                      local.get $l14
                                      i64.sub
                                      local.set $l12
                                      local.get $p2
                                      local.get $l14
                                      i32.wrap_i64
                                      i32.const 2
                                      i32.shl
                                      i32.add
                                      local.set $p1
                                      local.get $l17
                                      i64.extend_i32_u
                                      i64.const 5
                                      i64.shr_u
                                      local.get $l14
                                      i64.sub
                                      i64.const 1
                                      i64.add
                                      local.set $l14
                                      loop $L31
                                        local.get $l12
                                        i64.eqz
                                        br_if $B1
                                        local.get $p1
                                        i32.const -1
                                        i32.store
                                        local.get $l12
                                        i64.const -1
                                        i64.add
                                        local.set $l12
                                        local.get $p1
                                        i32.const 4
                                        i32.add
                                        local.set $p1
                                        local.get $l14
                                        i64.const -1
                                        i64.add
                                        local.tee $l14
                                        i64.eqz
                                        i32.eqz
                                        br_if $L31
                                        br $B5
                                      end
                                    end
                                    i32.const 153760311
                                    i32.const -1
                                    call $f10
                                    unreachable
                                  end
                                  i32.const 153760311
                                  i32.const -1
                                  call $f10
                                  unreachable
                                end
                                i32.const 153760311
                                i32.const -1
                                call $f10
                                unreachable
                              end
                              i32.const 153760311
                              i32.const -1
                              call $f10
                              unreachable
                            end
                            i32.const 153760311
                            i32.const -1
                            call $f10
                            unreachable
                          end
                          i32.const 153760311
                          i32.const -1
                          call $f10
                          unreachable
                        end
                        i32.const 153760311
                        i32.const -1
                        call $f10
                        unreachable
                      end
                      i32.const 153760311
                      i32.const -1
                      call $f10
                      unreachable
                    end
                    i32.const 153760311
                    i32.const -1
                    call $f10
                    unreachable
                  end
                  i32.const 153760311
                  i32.const 21
                  call $f9
                  unreachable
                end
                i32.const 153760311
                i32.const 32
                call $f8
                unreachable
              end
              local.get $l13
              local.get $l15
              i64.sub
              local.set $l12
              local.get $l15
              local.get $l14
              i64.sub
              local.set $l14
              local.get $p2
              local.get $l15
              i32.wrap_i64
              i32.const 2
              i32.shl
              i32.add
              local.set $p1
              loop $L32
                local.get $l12
                i64.const 0
                i64.eq
                br_if $B1
                local.get $p1
                local.get $p1
                i32.load
                local.get $l17
                i32.const -1
                local.get $l14
                i64.eqz
                select
                i32.or
                i32.store
                local.get $l12
                i64.const -1
                i64.add
                local.set $l12
                local.get $p1
                i32.const 4
                i32.add
                local.set $p1
                local.get $l14
                i64.const 1
                i64.add
                local.tee $l14
                i64.const 1
                i64.ne
                br_if $L32
              end
            end
            local.get $p5
            i32.eqz
            br_if $B3
            block $B33
              local.get $l16
              local.get $p4
              i32.load
              i32.ge_u
              br_if $B33
              local.get $p4
              local.get $l16
              i32.store
            end
            local.get $p5
            i32.const 1
            i32.eq
            br_if $B2
            local.get $l18
            local.get $p4
            i32.const 4
            i32.add
            local.tee $p1
            i32.load
            i32.lt_u
            br_if $B4
            local.get $p1
            local.get $l18
            i32.const 1
            i32.add
            i32.store
          end
          block $B34
            i32.const 0
            i32.load offset=1048864
            i32.eqz
            br_if $B34
            block $B35
              block $B36
                i32.const 0
                i32.load offset=1049392
                br_if $B36
                i32.const 0
                local.get $l11
                i64.store offset=1048872
                br $B35
              end
              local.get $l11
              call $f11
            end
            local.get $l10
            br_if $B34
            call $f12
          end
          local.get $l9
          i32.const 16
          i32.add
          call $f14
          block $B37
            i32.const 0
            i64.load offset=1049168
            local.get $l9
            i64.load offset=8
            local.tee $l12
            i64.eq
            br_if $B37
            i32.const 0
            local.get $l12
            i64.store offset=1049168
          end
          local.get $l9
          i32.const 112
          i32.add
          global.set $g0
          local.get $p7
          return
        end
        i32.const 153760311
        i32.const 95
        call $f9
        unreachable
      end
      i32.const 153760311
      i32.const 112
      call $f9
      unreachable
    end
    i32.const 153760311
    i32.const 87
    call $f9
    unreachable)
  (func $hem_flush (type $t10) (param $p0 i32) (param $p1 i32) (param $p2 i32) (param $p3 i32) (param $p4 i32) (param $p5 i32) (result i32)
    (local $l6 i32) (local $l7 i32) (local $l8 i64) (local $l9 i64) (local $l10 i64) (local $l11 i64) (local $l12 i64) (local $l13 i64) (local $l14 i32) (local $l15 i32) (local $l16 i32)
    global.get $g0
    i32.const 112
    i32.sub
    local.tee $l6
    global.set $g0
    local.get $l6
    i32.const 16
    i32.add
    i32.const 0
    i32.load offset=1048864
    local.tee $l7
    i32.eqz
    i32.const 0
    i64.load offset=1048872
    local.tee $l8
    call $f13
    local.get $l6
    i32.const 0
    i64.load offset=1049168
    local.tee $l9
    i64.store offset=8
    block $B0
      local.get $l9
      i64.eqz
      br_if $B0
      i32.const 0
      i64.const 0
      i64.store offset=1049168
    end
    block $B1
      block $B2
        block $B3
          block $B4
            block $B5
              block $B6
                block $B7
                  block $B8
                    block $B9
                      block $B10
                        block $B11
                          block $B12
                            local.get $p1
                            i32.const 536870911
                            i32.gt_u
                            br_if $B12
                            local.get $p1
                            i64.extend_i32_u
                            local.tee $l10
                            i64.const 2
                            i64.shl
                            local.tee $l9
                            local.get $p0
                            i64.extend_i32_u
                            i64.add
                            i64.const 4294967296
                            i64.ge_u
                            br_if $B12
                            block $B13
                              local.get $p0
                              br_if $B13
                              local.get $p1
                              br_if $B11
                            end
                            local.get $p3
                            i32.const 536870911
                            i32.gt_u
                            br_if $B10
                            local.get $p3
                            i64.extend_i32_u
                            i64.const 2
                            i64.shl
                            local.tee $l11
                            local.get $p2
                            i64.extend_i32_u
                            i64.add
                            i64.const 4294967296
                            i64.ge_u
                            br_if $B10
                            block $B14
                              local.get $p2
                              br_if $B14
                              local.get $p3
                              br_if $B9
                            end
                            local.get $p5
                            i32.const 536870911
                            i32.gt_u
                            br_if $B8
                            local.get $p5
                            i64.extend_i32_u
                            local.tee $l12
                            i64.const 2
                            i64.shl
                            local.tee $l13
                            local.get $p4
                            i64.extend_i32_u
                            i64.add
                            i64.const 4294967296
                            i64.ge_u
                            br_if $B8
                            block $B15
                              local.get $p4
                              br_if $B15
                              local.get $p5
                              br_if $B7
                            end
                            local.get $p2
                            local.get $l11
                            i32.wrap_i64
                            i32.add
                            local.set $l14
                            local.get $p0
                            local.get $l9
                            i32.wrap_i64
                            i32.add
                            local.set $l15
                            block $B16
                              local.get $p1
                              i32.eqz
                              br_if $B16
                              local.get $p3
                              i32.eqz
                              br_if $B16
                              local.get $p2
                              local.get $l15
                              i32.ge_u
                              br_if $B16
                              local.get $p0
                              local.get $l14
                              i32.lt_u
                              br_if $B6
                            end
                            local.get $p4
                            local.get $l13
                            i32.wrap_i64
                            i32.add
                            local.set $l16
                            block $B17
                              local.get $p1
                              i32.eqz
                              br_if $B17
                              local.get $p5
                              i32.eqz
                              br_if $B17
                              local.get $p4
                              local.get $l15
                              i32.ge_u
                              br_if $B17
                              local.get $p0
                              local.get $l16
                              i32.lt_u
                              br_if $B5
                            end
                            block $B18
                              local.get $p3
                              i32.eqz
                              br_if $B18
                              local.get $p5
                              i32.eqz
                              br_if $B18
                              local.get $p4
                              local.get $l14
                              i32.ge_u
                              br_if $B18
                              local.get $p2
                              local.get $l16
                              i32.lt_u
                              br_if $B4
                            end
                            block $B19
                              block $B20
                                block $B21
                                  local.get $p3
                                  br_table $B21 $B20 $B19
                                end
                                i32.const 1034928001
                                i32.const 1
                                call $f9
                                unreachable
                              end
                              i32.const 1034928001
                              i32.const 5
                              call $f9
                              unreachable
                            end
                            i32.const 0
                            local.set $p5
                            block $B22
                              local.get $p2
                              i32.load
                              local.tee $p3
                              local.get $p2
                              i32.const 4
                              i32.add
                              i32.load
                              local.tee $p1
                              i32.ge_u
                              br_if $B22
                              local.get $l10
                              local.get $p3
                              i64.extend_i32_u
                              local.tee $l11
                              local.get $l10
                              local.get $l11
                              i64.gt_u
                              select
                              local.set $l13
                              local.get $p1
                              i64.extend_i32_u
                              local.set $l10
                              i32.const 0
                              local.set $p5
                              loop $L23
                                local.get $l11
                                local.get $l13
                                i64.eq
                                br_if $B3
                                block $B24
                                  local.get $p0
                                  local.get $l11
                                  i32.wrap_i64
                                  local.tee $p1
                                  i32.const 2
                                  i32.shl
                                  i32.add
                                  local.tee $l15
                                  i32.load
                                  local.tee $p3
                                  i32.eqz
                                  br_if $B24
                                  local.get $l15
                                  i32.const 0
                                  i32.store
                                  i64.const 0
                                  local.get $l12
                                  local.get $p5
                                  i64.extend_i32_u
                                  i64.sub
                                  local.tee $l9
                                  local.get $l9
                                  local.get $l12
                                  i64.gt_u
                                  select
                                  local.set $l9
                                  local.get $p1
                                  i32.const 5
                                  i32.shl
                                  local.set $l15
                                  local.get $p4
                                  local.get $p5
                                  i32.const 2
                                  i32.shl
                                  i32.add
                                  local.set $p1
                                  loop $L25
                                    local.get $l9
                                    i64.const 0
                                    i64.eq
                                    br_if $B2
                                    local.get $p1
                                    local.get $p3
                                    i32.ctz
                                    local.get $l15
                                    i32.or
                                    i32.store
                                    local.get $p5
                                    i32.const 1
                                    i32.add
                                    local.tee $p5
                                    i32.eqz
                                    br_if $B1
                                    local.get $l9
                                    i64.const -1
                                    i64.add
                                    local.set $l9
                                    local.get $p1
                                    i32.const 4
                                    i32.add
                                    local.set $p1
                                    local.get $p3
                                    i32.const -1
                                    i32.add
                                    local.get $p3
                                    i32.and
                                    local.tee $p3
                                    br_if $L25
                                  end
                                end
                                local.get $l11
                                i64.const 1
                                i64.add
                                local.tee $l11
                                local.get $l10
                                i64.ne
                                br_if $L23
                              end
                              local.get $p2
                              i64.const 4294967295
                              i64.store align=4
                            end
                            block $B26
                              i32.const 0
                              i32.load offset=1048864
                              i32.eqz
                              br_if $B26
                              block $B27
                                block $B28
                                  i32.const 0
                                  i32.load offset=1049392
                                  br_if $B28
                                  i32.const 0
                                  local.get $l8
                                  i64.store offset=1048872
                                  br $B27
                                end
                                local.get $l8
                                call $f11
                              end
                              local.get $l7
                              br_if $B26
                              call $f12
                            end
                            local.get $l6
                            i32.const 16
                            i32.add
                            call $f14
                            block $B29
                              i32.const 0
                              i64.load offset=1049168
                              local.get $l6
                              i64.load offset=8
                              local.tee $l9
                              i64.eq
                              br_if $B29
                              i32.const 0
                              local.get $l9
                              i64.store offset=1049168
                            end
                            local.get $l6
                            i32.const 112
                            i32.add
                            global.set $g0
                            local.get $p5
                            return
                          end
                          i32.const 1034928001
                          i32.const -1
                          call $f10
                          unreachable
                        end
                        i32.const 1034928001
                        i32.const -1
                        call $f10
                        unreachable
                      end
                      i32.const 1034928001
                      i32.const -1
                      call $f10
                      unreachable
                    end
                    i32.const 1034928001
                    i32.const -1
                    call $f10
                    unreachable
                  end
                  i32.const 1034928001
                  i32.const -1
                  call $f10
                  unreachable
                end
                i32.const 1034928001
                i32.const -1
                call $f10
                unreachable
              end
              i32.const 1034928001
              i32.const -1
              call $f10
              unreachable
            end
            i32.const 1034928001
            i32.const -1
            call $f10
            unreachable
          end
          i32.const 1034928001
          i32.const -1
          call $f10
          unreachable
        end
        i32.const 1034928001
        i32.const 23
        call $f9
        unreachable
      end
      i32.const 1034928001
      i32.const 49
      call $f9
      unreachable
    end
    i32.const 1034928001
    i32.const 61
    call $f8
    unreachable)
  (func $hem_lis (type $t11) (param $p0 i32) (param $p1 i32) (param $p2 i32) (param $p3 i32) (param $p4 i32) (param $p5 i32) (param $p6 i32) (param $p7 i32) (param $p8 i32) (param $p9 i32) (param $p10 i32) (param $p11 i32) (param $p12 i32) (param $p13 i32) (result i32)
    (local $l14 i64) (local $l15 i64) (local $l16 i64) (local $l17 i64) (local $l18 i64) (local $l19 i64) (local $l20 i64) (local $l21 i64) (local $l22 i64) (local $l23 i64) (local $l24 i64) (local $l25 i32) (local $l26 i32) (local $l27 i32) (local $l28 i32) (local $l29 i32) (local $l30 i32)
    block $B0
      block $B1
        block $B2
          block $B3
            block $B4
              block $B5
                block $B6
                  block $B7
                    block $B8
                      block $B9
                        block $B10
                          block $B11
                            block $B12
                              block $B13
                                block $B14
                                  block $B15
                                    block $B16
                                      block $B17
                                        block $B18
                                          block $B19
                                            block $B20
                                              block $B21
                                                block $B22
                                                  block $B23
                                                    block $B24
                                                      block $B25
                                                        block $B26
                                                          block $B27
                                                            block $B28
                                                              block $B29
                                                                block $B30
                                                                  block $B31
                                                                    block $B32
                                                                      block $B33
                                                                        block $B34
                                                                          block $B35
                                                                            block $B36
                                                                              block $B37
                                                                                block $B38
                                                                                  block $B39
                                                                                    block $B40
                                                                                      block $B41
                                                                                        block $B42
                                                                                          block $B43
                                                                                            block $B44
                                                                                              block $B45
                                                                                                block $B46
                                                                                                  block $B47
                                                                                                    block $B48
                                                                                                      block $B49
                                                                                                        block $B50
                                                                                                          block $B51
                                                                                                            block $B52
                                                                                                              block $B53
                                                                                                                local.get $p1
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B53
                                                                                                                local.get $p1
                                                                                                                i64.extend_i32_u
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l14
                                                                                                                local.get $p0
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B53
                                                                                                                block $B54
                                                                                                                  local.get $p0
                                                                                                                  br_if $B54
                                                                                                                  local.get $p1
                                                                                                                  br_if $B52
                                                                                                                end
                                                                                                                local.get $p3
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B51
                                                                                                                local.get $p3
                                                                                                                i64.extend_i32_u
                                                                                                                local.tee $l15
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l16
                                                                                                                local.get $p2
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B51
                                                                                                                block $B55
                                                                                                                  local.get $p2
                                                                                                                  br_if $B55
                                                                                                                  local.get $p3
                                                                                                                  br_if $B50
                                                                                                                end
                                                                                                                local.get $p5
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B49
                                                                                                                local.get $p5
                                                                                                                i64.extend_i32_u
                                                                                                                local.tee $l17
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l18
                                                                                                                local.get $p4
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B49
                                                                                                                block $B56
                                                                                                                  local.get $p4
                                                                                                                  br_if $B56
                                                                                                                  local.get $p5
                                                                                                                  br_if $B48
                                                                                                                end
                                                                                                                local.get $p7
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B47
                                                                                                                local.get $p7
                                                                                                                i64.extend_i32_u
                                                                                                                local.tee $l19
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l20
                                                                                                                local.get $p6
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B47
                                                                                                                block $B57
                                                                                                                  local.get $p6
                                                                                                                  br_if $B57
                                                                                                                  local.get $p7
                                                                                                                  br_if $B46
                                                                                                                end
                                                                                                                local.get $p9
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B45
                                                                                                                local.get $p9
                                                                                                                i64.extend_i32_u
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l21
                                                                                                                local.get $p8
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B45
                                                                                                                block $B58
                                                                                                                  local.get $p8
                                                                                                                  br_if $B58
                                                                                                                  local.get $p9
                                                                                                                  br_if $B44
                                                                                                                end
                                                                                                                local.get $p11
                                                                                                                i32.const 536870911
                                                                                                                i32.gt_u
                                                                                                                br_if $B43
                                                                                                                local.get $p11
                                                                                                                i64.extend_i32_u
                                                                                                                local.tee $l22
                                                                                                                i64.const 2
                                                                                                                i64.shl
                                                                                                                local.tee $l23
                                                                                                                local.get $p10
                                                                                                                i64.extend_i32_u
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B43
                                                                                                                block $B59
                                                                                                                  local.get $p10
                                                                                                                  br_if $B59
                                                                                                                  local.get $p11
                                                                                                                  br_if $B42
                                                                                                                end
                                                                                                                local.get $p13
                                                                                                                i32.const 0
                                                                                                                i32.lt_s
                                                                                                                br_if $B41
                                                                                                                local.get $p12
                                                                                                                i64.extend_i32_u
                                                                                                                local.get $p13
                                                                                                                i64.extend_i32_u
                                                                                                                local.tee $l24
                                                                                                                i64.add
                                                                                                                i64.const 4294967296
                                                                                                                i64.ge_u
                                                                                                                br_if $B41
                                                                                                                block $B60
                                                                                                                  local.get $p12
                                                                                                                  br_if $B60
                                                                                                                  local.get $p13
                                                                                                                  br_if $B40
                                                                                                                end
                                                                                                                local.get $p4
                                                                                                                local.get $l18
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l25
                                                                                                                local.get $p0
                                                                                                                local.get $l14
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l26
                                                                                                                block $B61
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B61
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B61
                                                                                                                  local.get $p4
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B61
                                                                                                                  local.get $p0
                                                                                                                  local.get $l25
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B39
                                                                                                                end
                                                                                                                local.get $p6
                                                                                                                local.get $l20
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l27
                                                                                                                block $B62
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B62
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B62
                                                                                                                  local.get $p6
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B62
                                                                                                                  local.get $p0
                                                                                                                  local.get $l27
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B38
                                                                                                                end
                                                                                                                local.get $p8
                                                                                                                local.get $l21
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l28
                                                                                                                block $B63
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B63
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B63
                                                                                                                  local.get $p8
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B63
                                                                                                                  local.get $p0
                                                                                                                  local.get $l28
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B37
                                                                                                                end
                                                                                                                local.get $p10
                                                                                                                local.get $l23
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l29
                                                                                                                block $B64
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B64
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B64
                                                                                                                  local.get $p10
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B64
                                                                                                                  local.get $p0
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B36
                                                                                                                end
                                                                                                                local.get $p12
                                                                                                                local.get $p13
                                                                                                                i32.add
                                                                                                                local.set $l30
                                                                                                                block $B65
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B65
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B65
                                                                                                                  local.get $p12
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B65
                                                                                                                  local.get $p0
                                                                                                                  local.get $l30
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B35
                                                                                                                end
                                                                                                                local.get $p2
                                                                                                                local.get $l16
                                                                                                                i32.wrap_i64
                                                                                                                i32.add
                                                                                                                local.set $l26
                                                                                                                block $B66
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B66
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B66
                                                                                                                  local.get $p4
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B66
                                                                                                                  local.get $p2
                                                                                                                  local.get $l25
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B34
                                                                                                                end
                                                                                                                block $B67
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B67
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B67
                                                                                                                  local.get $p6
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B67
                                                                                                                  local.get $p2
                                                                                                                  local.get $l27
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B33
                                                                                                                end
                                                                                                                block $B68
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B68
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B68
                                                                                                                  local.get $p8
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B68
                                                                                                                  local.get $p2
                                                                                                                  local.get $l28
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B32
                                                                                                                end
                                                                                                                block $B69
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B69
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B69
                                                                                                                  local.get $p10
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B69
                                                                                                                  local.get $p2
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B31
                                                                                                                end
                                                                                                                block $B70
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B70
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B70
                                                                                                                  local.get $p12
                                                                                                                  local.get $l26
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B70
                                                                                                                  local.get $p2
                                                                                                                  local.get $l30
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B30
                                                                                                                end
                                                                                                                block $B71
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B71
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B71
                                                                                                                  local.get $p6
                                                                                                                  local.get $l25
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B71
                                                                                                                  local.get $p4
                                                                                                                  local.get $l27
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B29
                                                                                                                end
                                                                                                                block $B72
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B72
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B72
                                                                                                                  local.get $p8
                                                                                                                  local.get $l25
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B72
                                                                                                                  local.get $p4
                                                                                                                  local.get $l28
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B28
                                                                                                                end
                                                                                                                block $B73
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B73
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B73
                                                                                                                  local.get $p10
                                                                                                                  local.get $l25
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B73
                                                                                                                  local.get $p4
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B27
                                                                                                                end
                                                                                                                block $B74
                                                                                                                  local.get $p5
                                                                                                                  i32.eqz
                                                                                                                  br_if $B74
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B74
                                                                                                                  local.get $p12
                                                                                                                  local.get $l25
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B74
                                                                                                                  local.get $p4
                                                                                                                  local.get $l30
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B26
                                                                                                                end
                                                                                                                block $B75
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B75
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B75
                                                                                                                  local.get $p8
                                                                                                                  local.get $l27
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B75
                                                                                                                  local.get $p6
                                                                                                                  local.get $l28
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B25
                                                                                                                end
                                                                                                                block $B76
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B76
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B76
                                                                                                                  local.get $p10
                                                                                                                  local.get $l27
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B76
                                                                                                                  local.get $p6
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B24
                                                                                                                end
                                                                                                                block $B77
                                                                                                                  local.get $p7
                                                                                                                  i32.eqz
                                                                                                                  br_if $B77
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B77
                                                                                                                  local.get $p12
                                                                                                                  local.get $l27
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B77
                                                                                                                  local.get $p6
                                                                                                                  local.get $l30
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B23
                                                                                                                end
                                                                                                                block $B78
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B78
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B78
                                                                                                                  local.get $p10
                                                                                                                  local.get $l28
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B78
                                                                                                                  local.get $p8
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B22
                                                                                                                end
                                                                                                                block $B79
                                                                                                                  local.get $p9
                                                                                                                  i32.eqz
                                                                                                                  br_if $B79
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B79
                                                                                                                  local.get $p12
                                                                                                                  local.get $l28
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B79
                                                                                                                  local.get $p8
                                                                                                                  local.get $l30
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B21
                                                                                                                end
                                                                                                                block $B80
                                                                                                                  local.get $p11
                                                                                                                  i32.eqz
                                                                                                                  br_if $B80
                                                                                                                  local.get $p13
                                                                                                                  i32.eqz
                                                                                                                  br_if $B80
                                                                                                                  local.get $p10
                                                                                                                  local.get $l30
                                                                                                                  i32.ge_u
                                                                                                                  br_if $B80
                                                                                                                  local.get $p12
                                                                                                                  local.get $l29
                                                                                                                  i32.lt_u
                                                                                                                  br_if $B20
                                                                                                                end
                                                                                                                block $B81
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B81
                                                                                                                  i32.const 0
                                                                                                                  local.set $p7
                                                                                                                  local.get $p0
                                                                                                                  local.set $p5
                                                                                                                  loop $L82
                                                                                                                    local.get $l17
                                                                                                                    local.get $p5
                                                                                                                    i32.load
                                                                                                                    local.tee $l26
                                                                                                                    i64.extend_i32_s
                                                                                                                    i64.le_u
                                                                                                                    br_if $B19
                                                                                                                    local.get $p4
                                                                                                                    local.get $l26
                                                                                                                    i32.const 2
                                                                                                                    i32.shl
                                                                                                                    i32.add
                                                                                                                    local.get $p7
                                                                                                                    i32.store
                                                                                                                    local.get $p5
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p5
                                                                                                                    local.get $p1
                                                                                                                    local.get $p7
                                                                                                                    i32.const 1
                                                                                                                    i32.add
                                                                                                                    local.tee $p7
                                                                                                                    i32.ne
                                                                                                                    br_if $L82
                                                                                                                  end
                                                                                                                end
                                                                                                                block $B83
                                                                                                                  local.get $p3
                                                                                                                  i32.eqz
                                                                                                                  br_if $B83
                                                                                                                  local.get $l15
                                                                                                                  local.set $l18
                                                                                                                  local.get $p6
                                                                                                                  local.set $p5
                                                                                                                  local.get $l19
                                                                                                                  local.set $l14
                                                                                                                  loop $L84
                                                                                                                    local.get $l17
                                                                                                                    local.get $p2
                                                                                                                    i32.load
                                                                                                                    local.tee $p7
                                                                                                                    i64.extend_i32_s
                                                                                                                    i64.le_u
                                                                                                                    br_if $B18
                                                                                                                    local.get $l14
                                                                                                                    i64.const 0
                                                                                                                    i64.eq
                                                                                                                    br_if $B17
                                                                                                                    local.get $p5
                                                                                                                    local.get $p4
                                                                                                                    local.get $p7
                                                                                                                    i32.const 2
                                                                                                                    i32.shl
                                                                                                                    i32.add
                                                                                                                    i32.load
                                                                                                                    i32.store
                                                                                                                    local.get $p2
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p2
                                                                                                                    local.get $p5
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p5
                                                                                                                    local.get $l14
                                                                                                                    i64.const -1
                                                                                                                    i64.add
                                                                                                                    local.set $l14
                                                                                                                    local.get $l18
                                                                                                                    i64.const -1
                                                                                                                    i64.add
                                                                                                                    local.tee $l18
                                                                                                                    i64.eqz
                                                                                                                    i32.eqz
                                                                                                                    br_if $L84
                                                                                                                  end
                                                                                                                end
                                                                                                                block $B85
                                                                                                                  local.get $p1
                                                                                                                  i32.eqz
                                                                                                                  br_if $B85
                                                                                                                  loop $L86
                                                                                                                    local.get $l17
                                                                                                                    local.get $p0
                                                                                                                    i32.load
                                                                                                                    local.tee $p2
                                                                                                                    i64.extend_i32_s
                                                                                                                    i64.le_u
                                                                                                                    br_if $B16
                                                                                                                    local.get $p4
                                                                                                                    local.get $p2
                                                                                                                    i32.const 2
                                                                                                                    i32.shl
                                                                                                                    i32.add
                                                                                                                    i32.const -1
                                                                                                                    i32.store
                                                                                                                    local.get $p0
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p0
                                                                                                                    local.get $p1
                                                                                                                    i32.const -1
                                                                                                                    i32.add
                                                                                                                    local.tee $p1
                                                                                                                    br_if $L86
                                                                                                                  end
                                                                                                                end
                                                                                                                block $B87
                                                                                                                  local.get $p3
                                                                                                                  br_if $B87
                                                                                                                  i32.const 0
                                                                                                                  return
                                                                                                                end
                                                                                                                local.get $l15
                                                                                                                i64.const -1
                                                                                                                i64.add
                                                                                                                local.set $l17
                                                                                                                block $B88
                                                                                                                  local.get $p13
                                                                                                                  local.get $p11
                                                                                                                  i32.le_u
                                                                                                                  br_if $B88
                                                                                                                  i64.const 0
                                                                                                                  local.set $l16
                                                                                                                  local.get $l17
                                                                                                                  local.get $l22
                                                                                                                  local.get $l17
                                                                                                                  local.get $l22
                                                                                                                  i64.lt_u
                                                                                                                  select
                                                                                                                  local.tee $l17
                                                                                                                  local.get $l24
                                                                                                                  local.get $l17
                                                                                                                  local.get $l24
                                                                                                                  i64.lt_u
                                                                                                                  select
                                                                                                                  local.tee $l17
                                                                                                                  i64.const 15
                                                                                                                  i64.le_u
                                                                                                                  br_if $B15
                                                                                                                  block $B89
                                                                                                                    local.get $p12
                                                                                                                    local.get $p10
                                                                                                                    local.get $l15
                                                                                                                    i64.const -1
                                                                                                                    i64.add
                                                                                                                    local.tee $l14
                                                                                                                    local.get $l22
                                                                                                                    local.get $l14
                                                                                                                    local.get $l22
                                                                                                                    i64.lt_u
                                                                                                                    select
                                                                                                                    local.tee $l14
                                                                                                                    local.get $l24
                                                                                                                    local.get $l14
                                                                                                                    local.get $l24
                                                                                                                    i64.lt_u
                                                                                                                    select
                                                                                                                    i32.wrap_i64
                                                                                                                    local.tee $p1
                                                                                                                    i32.const 2
                                                                                                                    i32.shl
                                                                                                                    i32.add
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    i32.ge_u
                                                                                                                    br_if $B89
                                                                                                                    i64.const 0
                                                                                                                    local.set $l16
                                                                                                                    local.get $p10
                                                                                                                    local.get $p12
                                                                                                                    local.get $p1
                                                                                                                    i32.add
                                                                                                                    i32.const 1
                                                                                                                    i32.add
                                                                                                                    i32.lt_u
                                                                                                                    br_if $B15
                                                                                                                  end
                                                                                                                  local.get $p12
                                                                                                                  local.set $p1
                                                                                                                  local.get $p10
                                                                                                                  local.set $p0
                                                                                                                  local.get $l17
                                                                                                                  i64.const 1
                                                                                                                  i64.add
                                                                                                                  local.tee $l17
                                                                                                                  i64.const 4
                                                                                                                  local.get $l17
                                                                                                                  i64.const 3
                                                                                                                  i64.and
                                                                                                                  local.tee $l17
                                                                                                                  local.get $l17
                                                                                                                  i64.eqz
                                                                                                                  select
                                                                                                                  i64.sub
                                                                                                                  local.tee $l16
                                                                                                                  local.set $l17
                                                                                                                  loop $L90
                                                                                                                    local.get $p0
                                                                                                                    v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                                                                                                    v128.store align=4
                                                                                                                    local.get $p1
                                                                                                                    i32.const 0
                                                                                                                    i32.store align=1
                                                                                                                    local.get $p1
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p1
                                                                                                                    local.get $p0
                                                                                                                    i32.const 16
                                                                                                                    i32.add
                                                                                                                    local.set $p0
                                                                                                                    local.get $l17
                                                                                                                    i64.const -4
                                                                                                                    i64.add
                                                                                                                    local.tee $l17
                                                                                                                    i64.eqz
                                                                                                                    i32.eqz
                                                                                                                    br_if $L90
                                                                                                                    br $B15
                                                                                                                  end
                                                                                                                end
                                                                                                                i64.const 0
                                                                                                                local.set $l18
                                                                                                                block $B91
                                                                                                                  local.get $l17
                                                                                                                  local.get $l24
                                                                                                                  local.get $l17
                                                                                                                  local.get $l24
                                                                                                                  i64.lt_u
                                                                                                                  select
                                                                                                                  local.tee $l17
                                                                                                                  i64.const 16
                                                                                                                  i64.lt_u
                                                                                                                  br_if $B91
                                                                                                                  block $B92
                                                                                                                    local.get $p12
                                                                                                                    local.get $p10
                                                                                                                    local.get $l15
                                                                                                                    i64.const -1
                                                                                                                    i64.add
                                                                                                                    local.tee $l14
                                                                                                                    local.get $l24
                                                                                                                    local.get $l14
                                                                                                                    local.get $l24
                                                                                                                    i64.lt_u
                                                                                                                    select
                                                                                                                    i32.wrap_i64
                                                                                                                    local.tee $p1
                                                                                                                    i32.const 2
                                                                                                                    i32.shl
                                                                                                                    i32.add
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    i32.ge_u
                                                                                                                    br_if $B92
                                                                                                                    local.get $p10
                                                                                                                    local.get $p12
                                                                                                                    local.get $p1
                                                                                                                    i32.add
                                                                                                                    i32.const 1
                                                                                                                    i32.add
                                                                                                                    i32.lt_u
                                                                                                                    br_if $B91
                                                                                                                  end
                                                                                                                  local.get $p12
                                                                                                                  local.set $p1
                                                                                                                  local.get $p10
                                                                                                                  local.set $p0
                                                                                                                  local.get $l17
                                                                                                                  i64.const 1
                                                                                                                  i64.add
                                                                                                                  local.tee $l17
                                                                                                                  i64.const 4
                                                                                                                  local.get $l17
                                                                                                                  i64.const 3
                                                                                                                  i64.and
                                                                                                                  local.tee $l17
                                                                                                                  local.get $l17
                                                                                                                  i64.eqz
                                                                                                                  select
                                                                                                                  i64.sub
                                                                                                                  local.tee $l18
                                                                                                                  local.set $l17
                                                                                                                  loop $L93
                                                                                                                    local.get $p0
                                                                                                                    v128.const i32x4 0xffffffff 0xffffffff 0xffffffff 0xffffffff
                                                                                                                    v128.store align=4
                                                                                                                    local.get $p1
                                                                                                                    i32.const 0
                                                                                                                    i32.store align=1
                                                                                                                    local.get $p1
                                                                                                                    i32.const 4
                                                                                                                    i32.add
                                                                                                                    local.set $p1
                                                                                                                    local.get $p0
                                                                                                                    i32.const 16
                                                                                                                    i32.add
                                                                                                                    local.set $p0
                                                                                                                    local.get $l17
                                                                                                                    i64.const -4
                                                                                                                    i64.add
                                                                                                                    local.tee $l17
                                                                                                                    i64.const 0
                                                                                                                    i64.ne
                                                                                                                    br_if $L93
                                                                                                                  end
                                                                                                                end
                                                                                                                local.get $l24
                                                                                                                local.get $l18
                                                                                                                i64.sub
                                                                                                                local.set $l17
                                                                                                                local.get $l15
                                                                                                                local.get $l18
                                                                                                                i64.sub
                                                                                                                local.set $l14
                                                                                                                local.get $p12
                                                                                                                local.get $l18
                                                                                                                i32.wrap_i64
                                                                                                                local.tee $p0
                                                                                                                i32.add
                                                                                                                local.set $p1
                                                                                                                local.get $p10
                                                                                                                local.get $p0
                                                                                                                i32.const 2
                                                                                                                i32.shl
                                                                                                                i32.add
                                                                                                                local.set $p0
                                                                                                                loop $L94
                                                                                                                  local.get $l17
                                                                                                                  i64.eqz
                                                                                                                  br_if $B0
                                                                                                                  local.get $p1
                                                                                                                  i32.const 0
                                                                                                                  i32.store8
                                                                                                                  local.get $p0
                                                                                                                  i32.const -1
                                                                                                                  i32.store
                                                                                                                  local.get $l17
                                                                                                                  i64.const -1
                                                                                                                  i64.add
                                                                                                                  local.set $l17
                                                                                                                  local.get $p1
                                                                                                                  i32.const 1
                                                                                                                  i32.add
                                                                                                                  local.set $p1
                                                                                                                  local.get $p0
                                                                                                                  i32.const 4
                                                                                                                  i32.add
                                                                                                                  local.set $p0
                                                                                                                  local.get $l14
                                                                                                                  i64.const -1
                                                                                                                  i64.add
                                                                                                                  local.tee $l14
                                                                                                                  i64.eqz
                                                                                                                  i32.eqz
                                                                                                                  br_if $L94
                                                                                                                  br $B14
                                                                                                                end
                                                                                                              end
                                                                                                              i32.const 1457557959
                                                                                                              i32.const -1
                                                                                                              call $f10
                                                                                                              unreachable
                                                                                                            end
                                                                                                            i32.const 1457557959
                                                                                                            i32.const -1
                                                                                                            call $f10
                                                                                                            unreachable
                                                                                                          end
                                                                                                          i32.const 1457557959
                                                                                                          i32.const -1
                                                                                                          call $f10
                                                                                                          unreachable
                                                                                                        end
                                                                                                        i32.const 1457557959
                                                                                                        i32.const -1
                                                                                                        call $f10
                                                                                                        unreachable
                                                                                                      end
                                                                                                      i32.const 1457557959
                                                                                                      i32.const -1
                                                                                                      call $f10
                                                                                                      unreachable
                                                                                                    end
                                                                                                    i32.const 1457557959
                                                                                                    i32.const -1
                                                                                                    call $f10
                                                                                                    unreachable
                                                                                                  end
                                                                                                  i32.const 1457557959
                                                                                                  i32.const -1
                                                                                                  call $f10
                                                                                                  unreachable
                                                                                                end
                                                                                                i32.const 1457557959
                                                                                                i32.const -1
                                                                                                call $f10
                                                                                                unreachable
                                                                                              end
                                                                                              i32.const 1457557959
                                                                                              i32.const -1
                                                                                              call $f10
                                                                                              unreachable
                                                                                            end
                                                                                            i32.const 1457557959
                                                                                            i32.const -1
                                                                                            call $f10
                                                                                            unreachable
                                                                                          end
                                                                                          i32.const 1457557959
                                                                                          i32.const -1
                                                                                          call $f10
                                                                                          unreachable
                                                                                        end
                                                                                        i32.const 1457557959
                                                                                        i32.const -1
                                                                                        call $f10
                                                                                        unreachable
                                                                                      end
                                                                                      i32.const 1457557959
                                                                                      i32.const -1
                                                                                      call $f10
                                                                                      unreachable
                                                                                    end
                                                                                    i32.const 1457557959
                                                                                    i32.const -1
                                                                                    call $f10
                                                                                    unreachable
                                                                                  end
                                                                                  i32.const 1457557959
                                                                                  i32.const -1
                                                                                  call $f10
                                                                                  unreachable
                                                                                end
                                                                                i32.const 1457557959
                                                                                i32.const -1
                                                                                call $f10
                                                                                unreachable
                                                                              end
                                                                              i32.const 1457557959
                                                                              i32.const -1
                                                                              call $f10
                                                                              unreachable
                                                                            end
                                                                            i32.const 1457557959
                                                                            i32.const -1
                                                                            call $f10
                                                                            unreachable
                                                                          end
                                                                          i32.const 1457557959
                                                                          i32.const -1
                                                                          call $f10
                                                                          unreachable
                                                                        end
                                                                        i32.const 1457557959
                                                                        i32.const -1
                                                                        call $f10
                                                                        unreachable
                                                                      end
                                                                      i32.const 1457557959
                                                                      i32.const -1
                                                                      call $f10
                                                                      unreachable
                                                                    end
                                                                    i32.const 1457557959
                                                                    i32.const -1
                                                                    call $f10
                                                                    unreachable
                                                                  end
                                                                  i32.const 1457557959
                                                                  i32.const -1
                                                                  call $f10
                                                                  unreachable
                                                                end
                                                                i32.const 1457557959
                                                                i32.const -1
                                                                call $f10
                                                                unreachable
                                                              end
                                                              i32.const 1457557959
                                                              i32.const -1
                                                              call $f10
                                                              unreachable
                                                            end
                                                            i32.const 1457557959
                                                            i32.const -1
                                                            call $f10
                                                            unreachable
                                                          end
                                                          i32.const 1457557959
                                                          i32.const -1
                                                          call $f10
                                                          unreachable
                                                        end
                                                        i32.const 1457557959
                                                        i32.const -1
                                                        call $f10
                                                        unreachable
                                                      end
                                                      i32.const 1457557959
                                                      i32.const -1
                                                      call $f10
                                                      unreachable
                                                    end
                                                    i32.const 1457557959
                                                    i32.const -1
                                                    call $f10
                                                    unreachable
                                                  end
                                                  i32.const 1457557959
                                                  i32.const -1
                                                  call $f10
                                                  unreachable
                                                end
                                                i32.const 1457557959
                                                i32.const -1
                                                call $f10
                                                unreachable
                                              end
                                              i32.const 1457557959
                                              i32.const -1
                                              call $f10
                                              unreachable
                                            end
                                            i32.const 1457557959
                                            i32.const -1
                                            call $f10
                                            unreachable
                                          end
                                          i32.const 1457557959
                                          i32.const 12
                                          call $f9
                                          unreachable
                                        end
                                        i32.const 1457557959
                                        i32.const 30
                                        call $f9
                                        unreachable
                                      end
                                      i32.const 1457557959
                                      i32.const 25
                                      call $f9
                                      unreachable
                                    end
                                    i32.const 1457557959
                                    i32.const 40
                                    call $f9
                                    unreachable
                                  end
                                  local.get $l15
                                  local.get $l16
                                  i64.sub
                                  local.set $l18
                                  local.get $l24
                                  local.get $l16
                                  i64.sub
                                  local.set $l17
                                  local.get $l22
                                  local.get $l16
                                  i64.sub
                                  local.set $l14
                                  local.get $p12
                                  local.get $l16
                                  i32.wrap_i64
                                  local.tee $p0
                                  i32.add
                                  local.set $p1
                                  local.get $p10
                                  local.get $p0
                                  i32.const 2
                                  i32.shl
                                  i32.add
                                  local.set $p0
                                  loop $L95
                                    local.get $l17
                                    i64.const 0
                                    i64.eq
                                    br_if $B0
                                    local.get $p1
                                    i32.const 0
                                    i32.store8
                                    local.get $l14
                                    i64.const 0
                                    i64.eq
                                    br_if $B13
                                    local.get $p0
                                    i32.const -1
                                    i32.store
                                    local.get $l17
                                    i64.const -1
                                    i64.add
                                    local.set $l17
                                    local.get $l14
                                    i64.const -1
                                    i64.add
                                    local.set $l14
                                    local.get $p1
                                    i32.const 1
                                    i32.add
                                    local.set $p1
                                    local.get $p0
                                    i32.const 4
                                    i32.add
                                    local.set $p0
                                    local.get $l18
                                    i64.const -1
                                    i64.add
                                    local.tee $l18
                                    i64.const 0
                                    i64.ne
                                    br_if $L95
                                  end
                                end
                                i64.const 0
                                local.set $l17
                                i32.const 0
                                local.set $p7
                                loop $L96
                                  local.get $l17
                                  local.get $l19
                                  i64.eq
                                  br_if $B12
                                  block $B97
                                    local.get $p6
                                    local.get $l17
                                    i32.wrap_i64
                                    local.tee $l26
                                    i32.const 2
                                    i32.shl
                                    local.tee $p3
                                    i32.add
                                    i32.load
                                    local.tee $p5
                                    i32.const 0
                                    i32.lt_s
                                    br_if $B97
                                    i32.const 0
                                    local.set $p1
                                    block $B98
                                      local.get $p7
                                      i32.eqz
                                      br_if $B98
                                      local.get $p7
                                      local.set $p4
                                      loop $L99
                                        local.get $p1
                                        local.get $p4
                                        i32.add
                                        local.tee $p0
                                        local.get $p1
                                        i32.lt_u
                                        br_if $B11
                                        local.get $p0
                                        i32.const 1
                                        i32.shr_u
                                        local.tee $p0
                                        local.get $p9
                                        i32.ge_u
                                        br_if $B10
                                        local.get $l19
                                        local.get $p8
                                        local.get $p0
                                        i32.const 2
                                        i32.shl
                                        i32.add
                                        i32.load
                                        local.tee $p2
                                        i64.extend_i32_s
                                        i64.le_u
                                        br_if $B9
                                        local.get $p0
                                        i32.const 1
                                        i32.add
                                        local.get $p1
                                        local.get $p6
                                        local.get $p2
                                        i32.const 2
                                        i32.shl
                                        i32.add
                                        i32.load
                                        local.get $p5
                                        i32.lt_s
                                        local.tee $p2
                                        select
                                        local.tee $p1
                                        local.get $p4
                                        local.get $p0
                                        local.get $p2
                                        select
                                        local.tee $p4
                                        i32.lt_u
                                        br_if $L99
                                      end
                                      block $B100
                                        local.get $p1
                                        br_if $B100
                                        i32.const 0
                                        local.set $p1
                                        br $B98
                                      end
                                      local.get $p1
                                      i32.const -1
                                      i32.add
                                      local.tee $p0
                                      local.get $p9
                                      i32.ge_u
                                      br_if $B8
                                      local.get $l17
                                      local.get $l22
                                      i64.ge_u
                                      br_if $B7
                                      local.get $p10
                                      local.get $p3
                                      i32.add
                                      local.get $p8
                                      local.get $p0
                                      i32.const 2
                                      i32.shl
                                      i32.add
                                      i32.load
                                      i32.store
                                    end
                                    local.get $p1
                                    local.get $p9
                                    i32.ge_u
                                    br_if $B6
                                    local.get $p8
                                    local.get $p1
                                    i32.const 2
                                    i32.shl
                                    i32.add
                                    local.get $l26
                                    i32.store
                                    local.get $p7
                                    local.get $p1
                                    local.get $p7
                                    i32.eq
                                    i32.add
                                    local.set $p7
                                  end
                                  local.get $l17
                                  i64.const 1
                                  i64.add
                                  local.tee $l17
                                  local.get $l15
                                  i64.ne
                                  br_if $L96
                                end
                                block $B101
                                  local.get $p7
                                  br_if $B101
                                  i32.const 0
                                  return
                                end
                                local.get $p9
                                local.get $p7
                                i32.const -1
                                i32.add
                                local.tee $p1
                                i32.le_u
                                br_if $B5
                                local.get $p8
                                local.get $p1
                                i32.const 2
                                i32.shl
                                i32.add
                                i32.load
                                local.tee $p1
                                i32.const 0
                                i32.lt_s
                                br_if $B2
                                local.get $p13
                                local.get $p11
                                i32.le_u
                                br_if $B3
                                loop $L102
                                  local.get $p13
                                  local.get $p1
                                  i32.le_u
                                  br_if $B1
                                  local.get $p12
                                  local.get $p1
                                  i32.add
                                  i32.const 1
                                  i32.store8
                                  local.get $p11
                                  local.get $p1
                                  i32.le_u
                                  br_if $B4
                                  local.get $p10
                                  local.get $p1
                                  i32.const 2
                                  i32.shl
                                  i32.add
                                  i32.load
                                  local.tee $p1
                                  i32.const -1
                                  i32.gt_s
                                  br_if $L102
                                  br $B2
                                end
                              end
                              i32.const 1457557959
                              i32.const 61
                              call $f9
                              unreachable
                            end
                            i32.const 1457557959
                            i32.const 76
                            call $f9
                            unreachable
                          end
                          i32.const 1457557959
                          i32.const 95
                          call $f8
                          unreachable
                        end
                        i32.const 1457557959
                        i32.const 103
                        call $f9
                        unreachable
                      end
                      i32.const 1457557959
                      i32.const 100
                      call $f9
                      unreachable
                    end
                    i32.const 1457557959
                    i32.const 131
                    call $f9
                    unreachable
                  end
                  i32.const 1457557959
                  i32.const 127
                  call $f9
                  unreachable
                end
                i32.const 1457557959
                i32.const 138
                call $f9
                unreachable
              end
              i32.const 1457557959
              i32.const 161
              call $f9
              unreachable
            end
            i32.const 1457557959
            i32.const 181
            call $f9
            unreachable
          end
          loop $L103
            local.get $p1
            local.get $p13
            i32.ge_u
            br_if $B1
            local.get $p12
            local.get $p1
            i32.add
            i32.const 1
            i32.store8
            local.get $p10
            local.get $p1
            i32.const 2
            i32.shl
            i32.add
            i32.load
            local.tee $p1
            i32.const -1
            i32.gt_s
            br_if $L103
          end
        end
        local.get $p7
        return
      end
      i32.const 1457557959
      i32.const 173
      call $f9
      unreachable
    end
    i32.const 1457557959
    i32.const 56
    call $f9
    unreachable)
  (func $hem_set (type $t12) (param $p0 i32) (param $p1 i32) (param $p2 i32) (param $p3 i32) (param $p4 i32) (param $p5 i32) (param $p6 i32) (param $p7 f64) (result i32)
    (local $l8 i64) (local $l9 i64) (local $l10 i64) (local $l11 i32) (local $l12 i32) (local $l13 i32)
    block $B0
      block $B1
        block $B2
          block $B3
            block $B4
              block $B5
                block $B6
                  block $B7
                    block $B8
                      block $B9
                        block $B10
                          block $B11
                            block $B12
                              local.get $p1
                              i32.const 268435455
                              i32.gt_u
                              br_if $B12
                              local.get $p1
                              i64.extend_i32_u
                              i64.const 3
                              i64.shl
                              local.tee $l8
                              local.get $p0
                              i64.extend_i32_u
                              i64.add
                              i64.const 4294967296
                              i64.ge_u
                              br_if $B12
                              block $B13
                                local.get $p0
                                br_if $B13
                                local.get $p1
                                br_if $B11
                              end
                              local.get $p3
                              i32.const 536870911
                              i32.gt_u
                              br_if $B10
                              local.get $p3
                              i64.extend_i32_u
                              i64.const 2
                              i64.shl
                              local.tee $l9
                              local.get $p2
                              i64.extend_i32_u
                              i64.add
                              i64.const 4294967296
                              i64.ge_u
                              br_if $B10
                              block $B14
                                local.get $p2
                                br_if $B14
                                local.get $p3
                                br_if $B9
                              end
                              local.get $p5
                              i32.const 536870911
                              i32.gt_u
                              br_if $B8
                              local.get $p5
                              i64.extend_i32_u
                              i64.const 2
                              i64.shl
                              local.tee $l10
                              local.get $p4
                              i64.extend_i32_u
                              i64.add
                              i64.const 4294967296
                              i64.ge_u
                              br_if $B8
                              block $B15
                                local.get $p4
                                br_if $B15
                                local.get $p5
                                br_if $B7
                              end
                              local.get $p2
                              local.get $l9
                              i32.wrap_i64
                              i32.add
                              local.set $l11
                              local.get $p0
                              local.get $l8
                              i32.wrap_i64
                              i32.add
                              local.set $l12
                              block $B16
                                local.get $p1
                                i32.eqz
                                br_if $B16
                                local.get $p3
                                i32.eqz
                                br_if $B16
                                local.get $p2
                                local.get $l12
                                i32.ge_u
                                br_if $B16
                                local.get $p0
                                local.get $l11
                                i32.lt_u
                                br_if $B6
                              end
                              local.get $p4
                              local.get $l10
                              i32.wrap_i64
                              i32.add
                              local.set $l13
                              block $B17
                                local.get $p1
                                i32.eqz
                                br_if $B17
                                local.get $p5
                                i32.eqz
                                br_if $B17
                                local.get $p4
                                local.get $l12
                                i32.ge_u
                                br_if $B17
                                local.get $p0
                                local.get $l13
                                i32.lt_u
                                br_if $B5
                              end
                              block $B18
                                local.get $p3
                                i32.eqz
                                br_if $B18
                                local.get $p5
                                i32.eqz
                                br_if $B18
                                local.get $p4
                                local.get $l11
                                i32.ge_u
                                br_if $B18
                                local.get $p2
                                local.get $l13
                                i32.lt_u
                                br_if $B4
                              end
                              local.get $p1
                              local.get $p6
                              i32.le_u
                              br_if $B3
                              i32.const 0
                              local.set $p1
                              block $B19
                                local.get $p0
                                local.get $p6
                                i32.const 3
                                i32.shl
                                i32.add
                                local.tee $p0
                                f64.load
                                local.get $p7
                                f64.eq
                                br_if $B19
                                local.get $p0
                                local.get $p7
                                f64.store
                                local.get $p3
                                local.get $p6
                                i32.const 5
                                i32.shr_u
                                local.tee $p0
                                i32.le_u
                                br_if $B2
                                local.get $p2
                                local.get $p0
                                i32.const 2
                                i32.shl
                                i32.add
                                local.tee $p1
                                local.get $p1
                                i32.load
                                i32.const 1
                                local.get $p6
                                i32.shl
                                i32.or
                                i32.store
                                local.get $p5
                                i32.eqz
                                br_if $B1
                                block $B20
                                  local.get $p0
                                  local.get $p4
                                  i32.load
                                  i32.ge_u
                                  br_if $B20
                                  local.get $p4
                                  local.get $p0
                                  i32.store
                                end
                                i32.const 1
                                local.set $p1
                                local.get $p5
                                i32.const 1
                                i32.eq
                                br_if $B0
                                local.get $p0
                                local.get $p4
                                i32.const 4
                                i32.add
                                local.tee $p4
                                i32.load
                                i32.lt_u
                                br_if $B19
                                local.get $p4
                                local.get $p0
                                i32.const 1
                                i32.add
                                i32.store
                              end
                              local.get $p1
                              return
                            end
                            i32.const 1829017834
                            i32.const -1
                            call $f10
                            unreachable
                          end
                          i32.const 1829017834
                          i32.const -1
                          call $f10
                          unreachable
                        end
                        i32.const 1829017834
                        i32.const -1
                        call $f10
                        unreachable
                      end
                      i32.const 1829017834
                      i32.const -1
                      call $f10
                      unreachable
                    end
                    i32.const 1829017834
                    i32.const -1
                    call $f10
                    unreachable
                  end
                  i32.const 1829017834
                  i32.const -1
                  call $f10
                  unreachable
                end
                i32.const 1829017834
                i32.const -1
                call $f10
                unreachable
              end
              i32.const 1829017834
              i32.const -1
              call $f10
              unreachable
            end
            i32.const 1829017834
            i32.const -1
            call $f10
            unreachable
          end
          i32.const 1829017834
          i32.const 6
          call $f9
          unreachable
        end
        i32.const 1829017834
        i32.const 29
        call $f9
        unreachable
      end
      i32.const 1829017834
      i32.const 41
      call $f9
      unreachable
    end
    i32.const 1829017834
    i32.const 58
    call $f9
    unreachable)
  (table $T0 1 1 funcref)
  (memory $memory 17)
  (global $g0 (mut i32) (i32.const 1048576))
  (export "memory" (memory $memory))
  (export "__wasm_call_ctors" (func $__wasm_call_ctors))
  (export "blood_alloc" (func $blood_alloc))
  (export "blood_free" (func $blood_free))
  (export "__blood_last_trap_ptr" (func $__blood_last_trap_ptr))
  (export "hem_broadcast" (func $hem_broadcast))
  (export "hem_bump" (func $hem_bump))
  (export "hem_flush" (func $hem_flush))
  (export "hem_lis" (func $hem_lis))
  (export "hem_set" (func $hem_set))
  (data $d0 (i32.const 1048576) "<std.rt>\00\00\00\00\f4\ff\ff\ff\00\00\00\00"))
