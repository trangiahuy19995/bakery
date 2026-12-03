const assetPathPrefix = "./assets";
const imgComponent1CameraPlusOutline = `${assetPathPrefix}/f5ec2.svg`;
const imgRightSide = `${assetPathPrefix}/b542d.svg`;
const imgLeftSide = `${assetPathPrefix}/2417b.svg`;
const imgVuesaxLinearArrowLeft = `${assetPathPrefix}/2fe8a.svg`;

function Component1CameraPlusOutline({ className }: { className?: string }) {
  return (
    <div
      className={className || "relative size-[24px]"}
      data-node-id="273:12404"
      data-name="Component 1/camera-plus-outline"
    >
      <img
        alt=""
        className="absolute block inset-0 max-w-none size-full"
        src={imgComponent1CameraPlusOutline}
      />
    </div>
  );
}

export default function ChngTrinhKhuynMaiGimGia() {
  return (
    <div
      className="bg-[#f3f3f3] relative size-full"
      data-node-id="826:48301"
      data-name="Chương trình khuyến mãi giảm giá"
    >
      <div
        className="absolute content-stretch flex flex-col items-start left-0 top-[96px] w-[375px]"
        data-node-id="826:48302"
        data-name="Contact information"
      >
        <div
          className="content-stretch flex items-start px-[16px] py-[8px] relative shrink-0 w-full"
          data-node-id="826:48303"
          data-name="Group title"
        >
          <p
            className="[word-break:break-word] font-['SF_Pro_Text:Semibold'] leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[11px] tracking-[0.055px] whitespace-nowrap"
            data-node-id="826:48304"
          >
            Chương trình khuyến mãi giảm giá
          </p>
        </div>
        <div
          className="bg-white content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0"
          data-node-id="826:48305"
          data-name="Contact information"
        >
          <div
            className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[343px]"
            data-node-id="826:48308"
            data-name="Text field"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['SF_Pro_Text:Semibold'] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#111418] text-[0px] text-ellipsis tracking-[0.024px] w-full whitespace-nowrap"
              data-node-id="I826:48308;4:2228"
            >
              <p className="overflow-hidden text-[12px] text-ellipsis">
                <span className="leading-[16px]">Tổng số tiền được giảm</span>
                <span className="[word-break:break-word] font-['SF_Pro_Text:Regular'] leading-[16px] not-italic text-[#dc2626] tracking-[0.06px]">{`* `}</span>
              </p>
            </div>
            <div
              className="border border-[#d1d8db] border-solid content-stretch flex gap-[6px] items-center p-[10px] relative rounded-[4px] shrink-0 w-full"
              data-node-id="I826:48308;4:2229"
              data-name="Field"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['SF_Pro_Text:Regular'] leading-[20px] min-w-px not-italic overflow-hidden relative text-[#6b7280] text-[14px] text-ellipsis tracking-[0.028px] whitespace-nowrap"
                data-node-id="I826:48308;4:2234"
              >
                Nhập tổng số tiền được giảm
              </p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[343px]"
            data-node-id="826:48312"
            data-name="Add a photo button"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['SF_Pro_Text:Semibold'] justify-center leading-[0] min-w-full not-italic overflow-hidden relative shrink-0 text-[#111418] text-[12px] text-ellipsis w-[min-content] whitespace-nowrap"
              data-node-id="I826:48312;273:12398"
            >
              <p className="overflow-hidden text-ellipsis">
                <span className="leading-[16px]">Hình ảnh</span>
                <span className="leading-[16px] text-[#dc2626]">*</span>
              </p>
            </div>
            <div
              className="border-[#006638] border-[1.5px] border-solid content-stretch flex items-center justify-center overflow-clip p-[32px] relative rounded-[4px] shrink-0"
              data-node-id="I826:48312;273:12399"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(216, 255, 238, 0.48) 0%, rgba(216, 255, 238, 0.48) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
              }}
            >
              <Component1CameraPlusOutline className="relative shrink-0 size-[24px]" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute bg-white border-[#efefef] border-b border-solid content-stretch flex flex-col items-start left-0 top-0"
        data-node-id="826:48313"
        data-name="Top navigation"
      >
        <div
          className="content-stretch flex flex-col items-start relative shrink-0"
          data-node-id="826:48314"
          data-name="Bottom navigation"
        >
          <div
            className="h-[44px] overflow-clip relative shrink-0 w-[375px]"
            data-node-id="826:48315"
            data-name="Status Bar Background"
          >
            <div
              className="absolute h-[11.335px] right-[14.67px] top-[17.33px] w-[66.661px]"
              data-node-id="I826:48315;3:1882"
              data-name="Right Side"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRightSide}
              />
            </div>
            <div
              className="absolute h-[11.089px] left-[33.45px] top-[17.17px] w-[28.426px]"
              data-node-id="I826:48315;3:1896"
              data-name="Left Side"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgLeftSide}
              />
            </div>
          </div>
        </div>
        <div
          className="border-[#d1d8db] border-b border-solid content-stretch flex items-center justify-between p-[4px] relative shrink-0 w-[375px]"
          data-node-id="826:48317"
          data-name="Top Header"
        >
          <div
            className="relative shrink-0 size-[44px]"
            data-node-id="826:48318"
            data-name="Icon button"
          >
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2"
              data-node-id="826:48319"
              data-name="Back Icon"
            >
              <div
                className="absolute contents inset-0"
                data-node-id="I826:48319;137:5178"
                data-name="vuesax/linear/arrow-left"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgVuesaxLinearArrowLeft}
                />
              </div>
            </div>
          </div>
          <p
            className="[word-break:break-word] font-['SF_Pro_Text:Medium'] leading-[24px] not-italic relative shrink-0 text-[#333] text-[16px] text-center tracking-[0.032px] whitespace-nowrap"
            data-node-id="826:48320"
          >
            Ghi nhận CT hỗ trợ bán hàng
          </p>
          <div
            className="relative shrink-0 size-[44px]"
            data-node-id="826:48321"
            data-name="Icon button"
          >
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[10px] items-center justify-center left-1/2 p-[6px] size-[36px] top-1/2"
              data-node-id="826:48322"
              data-name="Icon Container"
            />
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 absolute bg-white border-[#efefef] border-solid border-t bottom-0 content-stretch drop-shadow-[0px_-1px_4px_rgba(0,0,0,0.1)] flex flex-col items-start left-1/2"
        data-node-id="826:48331"
        data-name="Bottom navigation"
      >
        <div
          className="content-stretch flex flex-col items-start pb-[8px] pt-[12px] px-[16px] relative shrink-0 w-full"
          data-node-id="826:48332"
          data-name="Contain"
        >
          <div
            className="bg-[#e5e7eb] content-stretch flex flex-col items-center justify-center p-[12px] relative rounded-[4px] shrink-0 w-full"
            data-node-id="826:48333"
            data-name="Primary Button ( Size: Large)"
          >
            <div
              className="content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0"
              data-node-id="I826:48333;1:333"
              data-name="Button"
            >
              <div
                className="[word-break:break-word] flex flex-col font-['SF_Pro_Text:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#989799] text-[14px] text-center tracking-[0.07px] whitespace-nowrap"
                data-node-id="I826:48333;1:334"
              >
                <p className="leading-[20px]">Gửi</p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="h-[34px] relative shrink-0 w-[375px]"
          data-node-id="826:48334"
          data-name="HomeIndicator"
        >
          <div
            className="-translate-x-1/2 absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]"
            data-node-id="I826:48334;2580:62358"
            data-name="Home Indicator"
          />
        </div>
      </div>
    </div>
  );
}
