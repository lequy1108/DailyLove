"use client";
import { useCallback, useState } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { OaqBoard } from "@/components/OaqBoard";
import { Wheel } from "@/components/Wheel";
import { usePoll } from "@/components/TetCard";
import { store, errorText, type OaqGame } from "@/lib/store";
import { replay } from "@/lib/o-an-quan";
import { nameOf, type Slot } from "@/lib/types";

export default function Oaq() {
  const { me, settings } = useApp(), them: Slot = me === "a" ? "b" : "a", [way, setWay] = useState<"xa" | "gan">("xa"), [game, load] = usePoll<OaqGame | null>(useCallback(() => store.game(), []), 3000), [near, setNear] = useState<number[]>([]), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [spin, setSpin] = useState(false), [fate, setFate] = useState("");
  const names = (first: Slot): [string, string] => [nameOf(settings, first), nameOf(settings, first === "a" ? "b" : "a")], run = async (f: () => Promise<void>) => { setErr(""); setBusy(true); try { await f(); } catch (x) { setErr(errorText(x)); } await load(); setBusy(false); };
  const moves = way === "xa" ? game?.moves : near, first: Slot = way === "xa" ? game?.first ?? me : me, b = moves ? replay(moves) : null, turn = b?.turn ?? 0, loser = b?.over && b.cap[0] !== b.cap[1] ? names(first)[b.cap[0] < b.cap[1] ? 0 : 1] : "", seat: 0 | 1 = way === "xa" ? (first === me ? 0 : 1) : turn;
  const again = (who: Slot) => { setSpin(false); setFate(""); if (way === "gan") setNear([]); else run(() => store.newGame(who)); }, fresh = way === "xa" ? !game : false;
  return (
    <>
      <h1>Ô ăn quan</h1>
      <div className="seg" role="group" aria-label="Cách chơi">{([["xa", "Mỗi người một máy"], ["gan", "Chung một máy"]] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={way === k} onClick={() => { setWay(k); setSpin(false); setFate(""); }}>{n}</button>)}</div>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack">
        {fresh || !moves ? <><p>Chưa có ván nào. Ai bày bàn thì chọn luôn người đi trước.</p><div className="actions"><button type="button" className="btn" disabled={busy} onClick={() => again(me)}>Bạn đi trước</button><button type="button" className="btn soft" disabled={busy} onClick={() => again(them)}>{nameOf(settings, them)} đi trước</button></div></>
          : <><OaqBoard key={way === "xa" ? game?.id : "gan"} moves={moves} seat={seat} mine={way === "gan" || seat === turn} names={names(first)} busy={busy} onMove={(mv) => (way === "gan" ? setNear([...near, mv]) : run(() => store.moveGame(game!.id, game!.moves.length, mv)))} />
            {b?.over ? <>{loser && (fate ? <p className="phat">{loser} chịu phạt: <b>{fate}</b></p> : spin ? <Wheel items={settings.punishments} onDone={async (x) => { setFate(x); setSpin(false); }} /> : settings.punishments.length > 1 && <button type="button" className="btn soft" onClick={() => setSpin(true)}>Quay hình phạt cho {loser}</button>)}
              <button type="button" className="btn" disabled={busy} onClick={() => again(first === "a" ? "b" : "a")}>Ván mới, đổi người đi trước</button></>
              : moves.length > 0 && <ConfirmButton className="text" title="Bày lại ván mới?" text="Ván đang chơi sẽ bỏ dở." action="Bày lại" onConfirm={() => again(me)}>Bày lại ván mới</ConfirmButton>}</>}
      </section>
      <details className="card luat"><summary>Luật chơi</summary><ul><li>Mỗi người 5 ô dân, mỗi ô 5 quân. Hai đầu là ô quan, một quan tính 10 điểm.</li><li>Chọn một ô bên mình, rải từng quân sang trái hoặc phải. Hết quân mà ô kế còn quân thì bốc rải tiếp.</li><li>Ô kế trống và ô sau đó có quân thì được ăn cả ô ấy. Cứ cách một ô trống lại ăn tiếp.</li><li>Gặp ô quan hoặc hai ô trống liền nhau thì mất lượt.</li><li>Hết quân bên mình thì lấy 5 quân đã ăn ra rải lại, thiếu thì nợ.</li><li>Hết cả hai quan thì ván kết thúc, quân còn bên ai người đó thu.</li></ul></details>
    </>);
}
